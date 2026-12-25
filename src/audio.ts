import type { Effect } from './state';

const cues: Partial<Record<Effect | 'chime', string>> = {
  wc:'huuhtelu', pet:'naukaisu', yarn:'naukaisu', climb:'naukaisu', 'mouse-orbit':'naukaisu',
  chime:'kilahdus', serve:'nam', 'case-eat':'nam', sweep:'lakaisu', wash:'pulputus', whoosh:'viuh', murmur:'mumina', sleep:'uni',
};

const birthdayTrack = 'synttari-mid.mp3';
const concertTracks = ['halloween-mid.mp3', 'kesäloma-mid.mp3', 'kultaa-mid.mp3', 'meow-mid.mp3'];

export class Sounds {
  private context?: AudioContext;
  private readonly music = new Audio();
  private bus?: GainNode;
  private musicGain?: GainNode;
  private track?: string;
  private lastConcertTrack?: string;
  private concert = false;
  private silent = false;
  private unlocked = false;
  private volume = 0;
  private clips = new Map<string,Promise<AudioBuffer>>();

  constructor() {
    this.music.hidden = true;
    this.music.preload = 'none';
    document.body.append(this.music);
    this.music.addEventListener('ended', () => {
      this.track = undefined;
      if (this.concert) this.updateMusic();
      else this.clearTrack();
    });
  }

  unlock() {
    const first = !this.unlocked;
    this.unlocked = true;
    try {
      this.context ??= new AudioContext();
      if (!this.bus) {
        this.bus = this.context.createGain();
        this.bus.connect(this.context.destination);
      }
      if (this.context.state === 'suspended') void this.context.resume().catch(() => undefined);
      if (!this.musicGain) {
        const source = this.context.createMediaElementSource(this.music);
        this.musicGain = this.context.createGain();
        this.musicGain.gain.value = this.volume;
        this.music.volume = 1;
        source.connect(this.musicGain).connect(this.context.destination);
      }
    } catch { /* Peli toimii myös asennetun äänituen puuttuessa. */ }
    if (first) this.updateMusic();
  }

  update(concert: boolean, muted: boolean, volume: number, hidden: boolean) {
    this.concert = concert;
    this.silent = muted || hidden;
    this.volume = volume * .65;
    const time = this.context?.currentTime ?? 0;
    this.bus?.gain.setTargetAtTime(this.silent ? 0 : volume * .24, time, .02);
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.volume, time, .02);
    else this.music.volume = this.volume;
    if (!concert && this.track !== birthdayTrack) this.clearTrack();
    this.updateMusic();
  }

  playBirthday() {
    this.selectTrack(birthdayTrack);
    this.updateMusic();
  }

  pause() {
    this.music.pause();
  }

  clearTrack() {
    if (!this.music.hasAttribute('src')) return;
    this.pause();
    this.track = undefined;
    this.music.removeAttribute('src');
    this.music.load();
  }

  private selectTrack(track: string) {
    this.track = track;
    this.music.src = import.meta.env.BASE_URL+'assets/music/'+encodeURIComponent(track);
  }

  private updateMusic() {
    if (!this.unlocked) return;
    if (this.silent) {
      this.pause();
      return;
    }
    if (!this.track && this.concert) {
      const choices = concertTracks.filter(track => track !== this.lastConcertTrack);
      this.lastConcertTrack = choices[Math.floor(Math.random() * choices.length)];
      this.selectTrack(this.lastConcertTrack);
    }
    if (this.track && this.music.paused) void this.music.play().catch(() => undefined);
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

  sing(muted: boolean) {
    if (muted || !this.context) return;
    [76,72,74,67].forEach((note,index) => this.tone(note,.24,.22,'triangle',index*.14));
  }

  private tone(note: number, duration: number, volume: number, wave: OscillatorType, delay = 0) {
    if (!this.context || !this.bus) return;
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
    voice.onended = () => {
      voice.disconnect();
      envelope.disconnect();
    };
    voice.start(time);
    voice.stop(time + duration + .01);
  }
}
