import type { Effect } from './state';

const cues: Partial<Record<Effect | 'chime', string>> = {
  wc:'huuhtelu', pet:'naukaisu', yarn:'naukaisu', climb:'naukaisu', 'mouse-orbit':'naukaisu',
  chime:'kilahdus', serve:'nam', 'case-eat':'nam', sweep:'lakaisu', wash:'pulputus', whoosh:'viuh', murmur:'mumina', sleep:'uni',
};

export class Sounds {
  private context?: AudioContext;
  private music?: number;
  private bus?: GainNode;
  private voices = new Set<OscillatorNode>();
  private step = 0;
  private clips = new Map<string,Promise<AudioBuffer>>();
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

  playEffect(effect: Effect | 'chime' | undefined, muted: boolean, successSound = false) {
    const name = (effect && cues[effect]) ?? (successSound ? cues.chime : undefined);
    const context = this.context;
    const bus = this.bus;
    if (!name || muted || !context || !bus) return;
    let clip = this.clips.get(name);
    if (!clip) {
      clip = fetch(import.meta.env.BASE_URL+'assets/sounds/'+name+'.wav').then(response => {
        if (!response.ok) throw new Error('Äänitiedosto puuttuu.');
        return response.arrayBuffer();
      }).then(bytes => context.decodeAudioData(bytes));
      this.clips.set(name,clip);
    }
    void clip.then(buffer => {
      if (document.hidden || context.state !== 'running') return;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(bus);
      source.onended = () => source.disconnect();
      source.start();
    }).catch(() => this.clips.delete(name));
  }

  chime(type: 'party' | 'sing', muted: boolean) {
    if (muted || !this.context) return;
    if (type === 'sing') {
      [76,72,74,67].forEach((note,index) => this.tone(note,.24,.22,'triangle',index*.14));
    } else {
      [60,64,67,72,76,79,84].forEach((note,index) => this.tone(note,.28,.15,'sine',index*.095));
    }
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
