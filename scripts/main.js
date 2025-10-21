const EventType = Packages.mindustry.game.EventType;
const State = Packages.mindustry.core.GameState.State;

function applyNoFog() {
  var rules = Vars.state != null ? Vars.state.rules : null;
  if (!rules) return;

  rules.fog = false;
  rules.staticFog = false;
}

// Called when a game begins and the world tiles are loaded
Events.on(EventType.WorldLoadEvent, function (e) {
  applyNoFog();
});

// Called when the game state changes
Events.on(EventType.StateChangeEvent, function (e) {
  // Called when the game starts playing
  if (e.to == State.playing) {
    applyNoFog();

    // Run once next tick too, in case any late fog mutators fire after us
    Events.run(EventType.Trigger.update, function () {
      applyNoFog();
    });
  }
});
