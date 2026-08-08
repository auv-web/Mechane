export type NoiseType = 'white' | 'pink' | 'brown';

export class NoiseGenerator {
  private audioContext: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying = false;
  private volume = 0.15; // Set a default reasonable volume
  private currentType: NoiseType = 'pink'; // Pink noise is warmest for studying

  init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  play(type: NoiseType = this.currentType) {
    this.currentType = type;
    if (this.isPlaying) {
      this.stop();
    }
    this.init();
    if (!this.audioContext) return;

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    const bufferSize = this.audioContext.sampleRate * 2; // 2 seconds of noise loop
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else if (type === 'pink') {
      // Kellet's refined Voss-McCartney method
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        let white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.11; // gain compensation
        b6 = white * 0.115926;
      }
    } else if (type === 'brown') {
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        let white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; // gain compensation
      }
    }

    this.noiseSource = this.audioContext.createBufferSource();
    this.noiseSource.buffer = buffer;
    this.noiseSource.loop = true;

    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.value = this.volume;

    // Connect nodes directly for clear, authentic sounds
    this.noiseSource.connect(this.gainNode);
    this.gainNode.connect(this.audioContext.destination);

    this.noiseSource.start();
    this.isPlaying = true;
  }

  stop() {
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch (e) {
        // Ignore
      }
    }
    this.isPlaying = false;
  }

  setVolume(vol: number) {
    this.volume = vol;
    if (this.gainNode) {
      this.gainNode.gain.value = vol;
    }
  }

  toggle(type: NoiseType = this.currentType) {
    if (this.isPlaying && this.currentType === type) {
      this.stop();
    } else {
      this.play(type);
    }
    return this.isPlaying;
  }

  getPlaying() {
    return this.isPlaying;
  }

  getType() {
    return this.currentType;
  }

  getVolume() {
    return this.volume;
  }
}

export const noiseGenerator = new NoiseGenerator();
