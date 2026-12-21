export class Sounds {
  private context?: AudioContext;
  private music?: number;
  private bus?: GainNode;
  private voices = new Set<OscillatorNode>();
  private step = 0;
  private readonly melody = [69, 72, 76, 72, 67, 71, 74, 79, 65, 69, 72, 76, 67, 71, 74, 71];
  private readonly bass = [45, 43, 41, 43];
  private enabled = false;

  unlock() {
    try {
      this.context ??= new AudioContext();
      if (!this.bus) {
        this.bus = this.context.createGain();
        this.bus.connect(this.context.destination);
      }
      if (this.context.state === 'suspended') void this.context.resume().catch(() => undefined);
      this.enabled = true;
    } catch { /* Peli toimii myös asennetun äänituen puuttuessa. */ }
  }

  update(playing: boolean, muted: boolean, volume: number) {
    if (!this.context || !this.bus) return;
    this.bus.gain.setTargetAtTime(muted ? 0 : volume * .24, this.context.currentTime, .02);
    if (!playing || muted) this.stop();
    else if (this.enabled && this.music === undefined) {
      this.step = 0;
      this.beat();
      this.music = window.setInterval(() => this.beat(), 235);
    }
  }

  stop() {
    if (this.music === undefined) return;
    clearInterval(this.music);
    this.music = undefined;
    for (const voice of this.voices) voice.stop();
    this.voices.clear();
  }

  private beat() {
    const current = this.step++ % 16;
    this.tone(this.melody[current], .19, .23, 'triangle');
    if (current % 2 === 0) this.tone(this.bass[Math.floor(current / 4)], .22, .21, 'sine');
    if (current % 4 === 2) this.tone(83, .045, .045, 'square');
  }

  chime(type: 'happy' | 'party' | 'purr' | 'sing', muted: boolean) {
    if (muted || !this.context) return;
    if (type === 'sing') {
      [76,72,74,67].forEach((note,index) => this.tone(note,.24,.22,'triangle',index*.14));
      return;
    }
    const notes = type === 'party' ? [60, 64, 67, 72, 76, 79, 84] : type === 'purr' ? [42, 44, 42] : [72, 79];
    notes.forEach((note, i) => this.tone(note, type === 'purr' ? .19 : .28, .15, 'sine', i * .095));
  }

  private tone(note: number, duration: number, volume: number, wave: OscillatorType, delay = 0) {
    if (!this.context || !this.bus || !this.enabled) return;
    const time = this.context.currentTime + delay;
    const voice = this.context.createOscillator();
    const envelope = this.context.createGain();
    voice.type = wave;
    voice.frequency.value = 440 * 2 ** ((note - 69) / 12);
    envelope.gain.setValueAtTime(.001, time);
    envelope.gain.exponentialRampToValueAtTime(volume, time + .018);
    envelope.gain.exponentialRampToValueAtTime(.001, time + duration);
    voice.connect(envelope);
    envelope.connect(this.bus);
    this.voices.add(voice);
    voice.onended = () => {
      this.voices.delete(voice);
      voice.disconnect();
      envelope.disconnect();
    };
    voice.start(time);
    voice.stop(time + duration + .01);
  }
}
