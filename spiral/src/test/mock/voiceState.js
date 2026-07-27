class MockVoiceState {
  constructor(data = {}) {
    this.guild = data.guild || null;
    this.channel = data.channel || null;
    this.channelId = data.channelId || data.channel?.id || null;
    this.member = data.member || null;
    this.user = data.user || data.member?.user || null;
    this.deaf = data.deaf || false;
    this.mute = data.mute || false;
    this.selfDeaf = data.selfDeaf || false;
    this.selfMute = data.selfMute || false;
    this.streaming = data.streaming || false;
  }

  equals(state) {
    return this.channelId === state?.channelId && this.deaf === state?.deaf && this.mute === state?.mute;
  }
}

module.exports = MockVoiceState;
