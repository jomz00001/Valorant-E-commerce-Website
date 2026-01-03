// SELECTOR --------------------------------------------------->
const hamburger = document.querySelector(".hamburger");
const bar = document.querySelectorAll(".bar");
const navMenu = document.querySelector(".nav-menu");
const sovaImg = document.querySelector(".sova-img");
const skillRadio = document.getElementsByName("skill-btn");
const abilitiesBtn = document.querySelectorAll(".abilities-ico");
const abilitiesTextHead = document.getElementById("abilities-text-head");
const abilitiesTextBody = document.getElementById("abilities-text-body");
const abilitiesSrc = document.getElementById("abilities-src");
const agentName = document.querySelector("#agent-name");
const agentPict = document.querySelectorAll(".agent");
const abilities = [
  [
    {
      skill: "Q - Shock Bolt",
      desc: "EQUIP a bow with a shock bolt. FIRE to send the explosive forward, detonating upon collision and damaging players nearby. HOLD FIRE to extend the range of the projectile. ALTERNATE FIRE to add up to two bounces to this arrow.",
      video: "video/Sova_Q_v001_web.mp4",
    },
    {
      skill: "E - Recon Bolt",
      desc: "EQUIP a bow with a recon bolt. FIRE to send the recon bolt forward, activating upon collision and revealing the location of nearby enemies caught in the line of sight of the bolt. HOLD FIRE to extend the range of the projectile. ALTERNATE FIRE to add up to two bounces to this arrow.",
      video: "video/Sova_E_v001_web.mp4",
    },
    {
      skill: "C - Owl Drone",
      desc: "EQUIP an owl drone. FIRE to deploy and take control of movement of the drone. While in control of the drone, FIRE to shoot a marking dart. This dart will reveal the location of any player struck by the dart.",
      video: "video/Sova_C_v001_web.mp4",
    },
    {
      skill: "X - Hunters Fury",
      desc: "EQUIP a bow with three long-range wall-piercing energy blasts. FIRE to release an energy blast in a line in front of Sova, dealing damage and revealing the location of enemies caught in the line. This ability can be RE-USED up to two more times while the ability timer is active.",
      video: "video/Sova_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Nova Pulse",
      desc: "Place Stars in Astral Form (X) ACTIVATE a Star to detonate a Nova Pulse. The Nova Pulse charges briefly then strikes, concussing all players in its area.",
      video: "video/RIFT21_Astra_Ability_Q.mp4",
    },
    {
      skill: "E - Nebula",
      desc: "Place Stars in Astral Form (X) ACTIVATE a Star to transform it into a Nebula (smoke). Use (F) on a Star to Dissipate it, returning the star to be placed in a new location after a delay. Dissipate briefly forms a fake Nebula at the Star’s location before returning.",
      video: "video/RIFT21_Astra_Ability_E_F.mp4",
    },
    {
      skill: "C - Gravity Well",
      desc: "Place Stars in Astral Form (X) ACTIVATE a Star to form a Gravity Well. Players in the area are pulled toward the center before it explodes, making all players still trapped inside fragile.",
      video: "video/RIFT21_Astra_Ability_C.mp4",
    },
    {
      skill: "X - Astral Form / Cosmic Divide",
      desc: "ACTIVATE (X) to enter Astral Form where you can place Stars with PRIMARY FIRE. Stars can be reactivated later, transforming them into a Nova Pulse, Nebula, or Gravity Well. When Cosmic Divide is charged, use SECONDARY FIRE in Astral Form to begin aiming it, then PRIMARY FIRE to select two locations. An infinite Cosmic Divide connects the two points you select. Cosmic Divide blocks bullets and heavily dampens audio.",
      video: "video/RIFT21_Astra_Ability_ULT.mp4",
    },
  ],
  [
    {
      skill: "Q - Flashpoint",
      desc: "EQUIP a blinding charge. FIRE the charge to set fast-acting burst through the wall. The charge detonates to blind all players looking at it.",
      video: "video/Breach_Q_v001_web.mp4",
    },
    {
      skill: "E - Fault Line",
      desc: "EQUIP a seismic blast. HOLD FIRE to increase the distance. RELEASE to set off the quake, dazing all players in its zone and in a line up to the zone",
      video: "video/Breach_E_v001_web.mp4",
    },
    {
      skill: "C - Aftershock",
      desc: "EQUIP a fusion charge. FIRE the charge to set a slow-acting burst through the wall. The burst does heavy damage to anyone caught in its area.",
      video: "video/Breach_C_v001_web.mp4",
    },
    {
      skill: "X - Rolling Thunder",
      desc: "EQUIP a seismic charge. FIRE to send a cascading quake through all terrain in a large cone. The quake dazes and knocks up anyone caught in it.",
      video: "video/Breach_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Incendiary",
      desc: "EQUIP an incendiary grenade launcher. FIRE to launch a grenade that detonates as it comes to a rest on the floor, creating a lingering fire zone that damages players within the zone.",
      video: "video/Brimstone_Q_v001_web.mp4",
    },
    {
      skill: "E - Sky Smoke",
      desc: "EQUIP a tactical map. FIRE to set locations where Brimstone’s smoke clouds will land. ALTERNATE FIRE to confirm, launching long-lasting smoke clouds that block vision in the selected area.",
      video: "video/Brimstone_E_v001_web.mp4",
    },
    {
      skill: "C - Stim Beacon",
      desc: "EQUIP a stim beacon. FIRE to toss the stim beacon in front of Brimstone. Upon landing, the stim beacon will create a field that grants players RapidFire.",
      video: "video/Brimstone_C_v001_web.mp4",
    },
    {
      skill: "X - Orbital Strike",
      desc: "EQUIP a tactical map. FIRE to launch a lingering orbital strike laser at the selected location, dealing high damage-over-time to players caught in the selected area.",
      video: "video/Brimstone_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Cyber Cage",
      desc: "INSTANTLY toss the cyber cage in front of Cypher. Activate to create a zone that blocks vision and slows enemies who pass through it.",
      video: "video/Cypher_Q_v001_web.mp4",
    },
    {
      skill: "E - Spycam",
      desc: "EQUIP a spycam. FIRE to place the spycam at the targeted location. RE-USE this ability to take control of the camera’s view. While in control of the camera, FIRE to shoot a marking dart. This dart will reveal the location of any player struck by the dart.",
      video: "video/Cypher_E_v001_web.mp4",
    },
    {
      skill: "C - Trapwire",
      desc: "EQUIP a trapwire. FIRE to place a destructible and covert tripwire at the targeted location creating a line that spans between the placed location and the wall opposite. Enemy players who cross a tripwire will be tethered, revealed, and dazed after a short period if they do not destroy the device in time. This ability can be picked up to be REDEPLOYED.",
      video: "video/Cypher_C_v001_web.mp4",
    },
    {
      skill: "X - Neural Theft",
      desc: "INSTANTLY use on a dead enemy player in your crosshairs to reveal the location of all living enemy players.",
      video: "video/Cypher_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Updraft",
      desc: "INSTANTLY propel Jett high into the air.",
      video: "video/Jett_Q_v001_web.mp4",
    },
    {
      skill: "E - Tailwind",
      desc: "INSTANTLY propel Jett in the direction she is moving. If Jett is standing still, she will propel forward.",
      video: "video/Jett_E_v001_web.mp4",
    },
    {
      skill: "C - Cloudburst",
      desc: "INSTANTLY throw a projectile that expands into a brief vision-blocking cloud on impact with a surface. HOLD the ability key to curve the smoke in the direction of your crosshair.",
      video: "video/Jett_C_v001_web.mp4",
    },
    {
      skill: "X - Blade Storm",
      desc: "EQUIP a set of highly accurate knives that recharge on killing an opponent. FIRE to throw a single knife at your target. ALTERNATE FIRE to throw all remaining daggers at your target.",
      video: "video/Jett_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - FLASH/drive",
      desc: "EQUIP a flash grenade. FIRE to throw. The flash grenade explodes after a short fuse, blinding anyone in line of sight.",
      video: "video/KAYO_C_v002_web.mp4",
    },
    {
      skill: "E - ZERO/point",
      desc: "EQUIP a suppression blade. FIRE to throw. The blade sticks to the first surface it hits, winds up, and suppresses anyone in the radius of the explosion.",
      video: "video/KAYO_E_v002_web.mp4",
    },
    {
      skill: "C - FRAG/ment",
      desc: "EQUIP an explosive fragment. FIRE to throw. The fragment sticks to the floor and explodes multiple times, dealing near lethal damage at the center with each explosion.",
      video: "video/KAYO_Q_v001_web.mp4",
    },
    {
      skill: "X - NULL/cmd",
      desc: "INSTANTLY overload with polarized radianite energy that empowers KAY/O and causes large energy pulses to emit from his location. Enemies hit with these pulses are suppressed for a short duration.",
      video: "video/KAYO_X_v003_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Alarmbot",
      desc: "EQUIP a covert Alarmbot. FIRE to deploy a bot that hunts down enemies that get in range. After reaching its target, the bot explodes, applying Vulernable. HOLD EQUIP to recall a deployed bot.",
      video: "video/AlarmBot_LowQuality.mp4",
    },
    {
      skill: "E - Turret",
      desc: "EQUIP a Turret. FIRE to deploy a turret that fires at enemies in a 180 degree cone. HOLD EQUIP to recall the deployed turret.",
      video: "video/Turret_LowQuality.mp4",
    },
    {
      skill: "C - Nanoswarm",
      desc: "EQUIP a Nanoswarm grenade. FIRE to throw the grenade. Upon landing, the Nanoswarm goes covert. ACTIVATE the Nanoswarm to deploy a damaging swarm of nanobots.",
      video: "video/Grenade_LowQuality.mp4",
    },
    {
      skill: "X - Lockdown",
      desc: "EQUIP the Lockdown device. FIRE to deploy the device. After a long windup, the device Detains all enemies caught in the radius. The device can be destroyed by enemies.",
      video: "video/Ultimate_LowQualityV02.mp4",
    },
  ],
  [
    {
      skill: "Q - Paranoia",
      desc: "INSTANTLY fire a shadow projectile forward, briefly reducing the vision range of all players it touches. This projectile can pass straight through walls.",
      video: "video/Omen_Q_v001_web.mp4",
    },
    {
      skill: "E - Dark Cover",
      desc: "EQUIP a shadow orb and see its range indicator. FIRE to throw the shadow orb to the marked location, creating a long-lasting shadow sphere that blocks vision. HOLD ALTERNATE FIRE while targeting to move the marker further away. HOLD the ability key with targeting to move the market closer.",
      video: "video/Omen_E_v001_web.mp4",
    },
    {
      skill: "C - Shrouded Step",
      desc: "EQUIP a shadow walk ability and see its range indicator. FIRE to begin a brief channel, then teleport to the marked location.",
      video: "video/Omen_C_v001_web.mp4",
    },
    {
      skill: "X - From The Shadows",
      desc: "EQUIP a tactical map. FIRE to begin teleporting to the selected location. While teleporting, Omen will appear as a Shade that can be destroyed by an enemy to cancel his teleport.",
      video: "video/Omen_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Curveball",
      desc: "EQUIP a flare orb that takes a curving path and detonates shortly after throwing. FIRE to curve the flare orb to the left, detonating and blinding any player who sees the orb. ALTERNATE FIRE to curve the flare orb to the right.",
      video: "video/Phoenix_Q_v001_web.mp4",
    },
    {
      skill: "E - Hot Hands",
      desc: "EQUIP a fireball. FIRE to throw a fireball that explodes after a set amount of time or upon hitting the ground, creating a lingering fire zone that damages enemies.",
      video: "video/Phoenix_E_v001_web.mp4",
    },
    {
      skill: "C - Blaze",
      desc: "EQUIP a flame wall. FIRE to create a line of flame that moves forward, creating a wall of fire that blocks vision and damages players passing through it. HOLD FIRE to bend the wall in the direction of your crosshair.",
      video: "video/Phoenix_C_v001_web.mp4",
    },
    {
      skill: "X - Run It Back",
      desc: "INSTANTLY place a marker at Phoenix’s location. While this ability is active, dying or allowing the timer to expire will end this ability and bring Phoenix back to this location with full health.",
      video: "video/Phoenix_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Cove",
      desc: "EQUIP a sphere of shielding water. FIRE to throw. ALT FIRE to underhand throw. Upon impacting the ground, spawn a destructible water shield that blocks bullets.",
      video: "video/Harbor_Q_v001_web.mp4",
    },
    {
      skill: "E - High Tide",
      desc: "EQUIP a wall of water. FIRE to send the water forward along the ground. HOLD FIRE to guide the water in the direction of your crosshair, passing through the world, spawning a wall along the water’s path. ALT FIRE while bending to stop the water early. Players hit are SLOWED.",
      video: "video/Harbor_E_v001_web.mp4",
    },
    {
      skill: "C - Cascade",
      desc: "EQUIP a wave of water. FIRE to send the wave rolling forward and through walls. RE- USE to stop the wave. Players hit are SLOWED.",
      video: "video/Harbor_C_v001_web.mp4",
    },
    {
      skill: "X - Reckoning",
      desc: "EQUIP the full power of your Artifact. FIRE to summon a geyser pool on the ground. Enemy players in the area are targeted by successive geyser strikes. Players caught within a strike are CONCUSSED.",
      video: "video/Harbor_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Relay Bolt",
      desc: "INSTANTLY throw an energy bolt that bounces once. Upon hitting each surface, the bolt electrifies the ground below with a concussive blast.",
      video: "video/VAL_Neon_Ability-Q_Preview_Stun_noHUD_Web_h264.mp4",
    },
    {
      skill: "E - High Gear",
      desc: "INSTANTLY channel Neon’s power for increased speed. When charged, ALT FIRE to trigger an electric slide. Slide charge resets every two kills.",
      video: "video/VAL_Neon_Ability-E_Preview_Sprint_noHUD_Web_h264.mp4",
    },
    {
      skill: "C - Fast Lane",
      desc: "FIRE two energy lines forward on the ground that extend a short distance or until they hit a surface. The lines rise into walls of static electricity that block vision and damage enemies passing through them.",
      video: "video/VAL_Neon_Ability-C_Preview_Walls_noHUD_Web_h264.mp4",
    },
    {
      skill: "X - Overdrive",
      desc: "Unleash Neon’s full power and speed for a short duration. FIRE to channel the power into a deadly lightning beam with high movement accuracy. The duration resets on each kill.",
      video: "video/VAL_Neon_Ability-X_Preview_Ult_noHUD_Web_h264.mp4",
    },
  ],
  [
    {
      skill: "Q - Blast Pack",
      desc: "INSTANTLY throw a Blast Pack that will stick to surfaces. RE-USE the ability after deployment to detonate, damaging and moving anything hit. Raze isn't damaged by this ability, but will still take fall damage if launched up far enough.",
      video: "video/Raze_Q_v001_web.mp4",
    },
    {
      skill: "E - Paint Shells",
      desc: "EQUIP a cluster grenade. FIRE to throw the grenade, which does damage and creates sub-munitions, each doing damage to anyone in their range.",
      video: "video/Raze_E_v001_web.mp4",
    },
    {
      skill: "C - Boom Bot",
      desc: "EQUIP a Boom Bot. FIRE will deploy the bot, causing it to travel in a straight line on the ground, bouncing off walls. The Boom Bot will lock on to any enemies in its frontal cone and chase them, exploding for heavy damage if it reaches them.",
      video: "video/Raze_C_v001_web.mp4",
    },
    {
      skill: "X - Showstopper",
      desc: "EQUIP a rocket launcher. FIRE shoots a rocket that does massive area damage on contact with anything.",
      video: "video/Raze_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Devour",
      desc: "Enemies killed by Reyna leave behind Soul Orbs that last 3 seconds. INSTANTLY consume a nearby soul orb, rapidly healing for a short duration. Health gained through this skill exceeding 100 will decay over time. If EMPRESS is active, this skill will automatically cast and not consume the orb.",
      video: "video/Reyna_Q_v001_web.mp4",
    },
    {
      skill: "E - Dismiss",
      desc: "INSTANTLY consume a nearby soul orb, becoming intangible for a short duration. If EMPRESS is active, also become invisible.",
      video: "video/Reyna_E_v002_web.mp4",
    },
    {
      skill: "C - Leer",
      desc: "EQUIP an ethereal destructible eye. ACTIVATE to cast the eye a short distance forward. The eye will Nearsight all enemies who look at it.",
      video: "video/Reyna_C_v002_web.mp4",
    },
    {
      skill: "X - Empress",
      desc: "INSTANTLY enter a frenzy, increasing firing speed, equip and reload speed dramatically. Scoring a kill renews the duration.",
      video: "video/Reyna_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Slow Orb",
      desc: "EQUIP a slowing orb. FIRE to throw a slowing orb forward that detonates upon landing, creating a lingering field that slows players caught inside of it.",
      video: "video/Sage_Q_v001_web.mp4",
    },
    {
      skill: "E - Healing Orb",
      desc: "EQUIP a healing orb. FIRE with your crosshairs over a damaged ally to activate a heal-over-time on them. ALT FIRE while Sage is damaged to activate a self heal-over-time.",
      video: "video/Sage_E_v001_web.mp4",
    },
    {
      skill: "C - Barrier Orb",
      desc: "EQUIP a barrier orb. FIRE places a solid wall. ALT FIRE rotates the targeter.",
      video: "video/Sage_C_v001_web.mp4",
    },
    {
      skill: "X - Resurrection",
      desc: "EQUIP a resurrection ability. FIRE with your crosshairs placed over a dead ally to begin resurrecting them. After a brief channel, the ally will be brought back to life with full health.",
      video: "video/Sage_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Trailblazer",
      desc: "EQUIP a Tasmanian tiger trinket. FIRE to send out and take control of the predator. While in control, FIRE to leap forward, exploding in a concussive blast and damaging directly hit enemies.",
      video: "video/Val_Skye_Q_Ability_Web.mp4",
    },
    {
      skill: "E - Guiding Light",
      desc: "EQUIP a hawk trinket. FIRE to send it forward. HOLD FIRE to guide the hawk in the direction of your crosshair. RE-USE while the hawk is in flight to transform it into a flash that plays a hit confirm if an enemy was within range and line of sight.",
      video: "video/Val_Skye_E_Ability_Web.mp4",
    },
    {
      skill: "C - Regrowth",
      desc: "EQUIP a healing trinket. HOLD FIRE to channel, healing allies in range and line of sight. Can be reused until her healing pool is depleted. Skye cannot heal herself.",
      video: "video/Val_Skye_C_Ability_Web.mp4",
    },
    {
      skill: "X - Seekers",
      desc: "EQUIP a Seeker trinket. FIRE to send out three Seekers to track down the three closest enemies. If a Seeker reaches its target, it nearsights them.",
      video: "video/Val_Skye_X_Ability_Web.mp4",
    },
  ],
  [
    {
      skill: "Q - Poison Cloud",
      desc: "EQUIP a gas emitter. FIRE to throw the emitter that perpetually remains throughout the round. RE-USE the ability to create a toxic gas cloud at the cost of fuel. This ability can be RE-USED more than once and can be picked up to be REDEPLOYED.",
      video: "video/Viper_Q_v001_web.mp4",
    },
    {
      skill: "E - Toxic Screen",
      desc: "EQUIP a gas emitter launcher. FIRE to deploy a long line of gas emitters. RE-USE the ability to create a tall wall of toxic gas at the cost of fuel. This ability can be RE-USED more than once.",
      video: "video/Viper_E_v001_web.mp4",
    },
    {
      skill: "C - Snake Bite",
      desc: "EQUIP a chemical launcher. FIRE to launch a canister that shatters upon hitting the floor, creating a lingering chemical zone that damages and slows enemies.",
      video: "video/Viper_C_v001_web.mp4",
    },
    {
      skill: "X - Viper’s Pit",
      desc: "EQUIP a chemical sprayer. FIRE to spray a chemical cloud in all directions around Viper, creating a large cloud that reduces the vision range and maximum health of players inside of it.",
      video: "video/Viper_X_v001_web.mp4",
    },
  ],
  [
    {
      skill: "Q - Blindside",
      desc: "EQUIP to rip an unstable dimensional fragment from reality. FIRE to throw the fragment, activating a flash that winds up once it collides with a hard surface in the world",
      video: "video/Yoru_Abilities_Blinding_1_1.mp4",
    },
    {
      skill: "E - Gatecrash",
      desc: "EQUIP to harness a rift tether FIRE to send the tether out moving forward ALT FIRE to place a tether in place ACTIVATE to teleport to the tether's location",
      video: "video/Yoru_Abilities_Teleport_1_1.mp4",
    },
    {
      skill: "C - Fakeout",
      desc: "EQUIP an echo that mimics footsteps when activated FIRE to activate and send the echo forward ALT FIRE to place an echo in place USE the inactive echo to send it forward",
      video: "video/Yoru_Abilities_Footsteps_1.mp4",
    },
    {
      skill: "X - Dimensional Drift",
      desc: "EQUIP a mask that can see between dimensions. FIRE to drift into Yoru's dimension, unable to be affected or seen by enemies from the outside",
      video: "video/Yoru_Abilities_ULT_3_1.mp4",
    },
  ],
];

/*===== SCROLL REVEAL =====*/
const sr = ScrollReveal({
  origin: "bottom",
  distance: "200px",
  duration: 2000,
});

// EVENT ------------------------------------------------------>

// Header Reveal
sr.reveal(".sova-img-container", { distance: "200px", reset: false });
sr.reveal("#agent-name", {});
sr.reveal(".desc-container", {});

// Abilities
sr.reveal(".skill-container h1", { origin: "left" });
sr.reveal(".abilities-ico", { origin: "left" });
sr.reveal(".abilities-text", { origin: "left" });

// Agents Reveal
sr.reveal(".other-agents h1", { origin: "left" });
sr.reveal(".agent", { delay: 500 });
sr.reveal(".play-now", {});

// Add event listener to hamburger bar
hamburger.addEventListener("click", mobileMenu);

// Add class to give animation
function mobileMenu() {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
  bar.forEach((el) => {
    el.classList.toggle("active");
  });
}

// Make hamburger menu closed once we clicked a link
const navLink = document.querySelectorAll(".nav-link");

navLink.forEach((n) => n.addEventListener("click", closeMenu));

// Give sova image animation
window.addEventListener("scroll", () => {
  let value = window.scrollY;
  sovaImg.style.top = value * -0.2 + "px";

  if (value > 250) {
    sovaImg.style.top = -50 + "px";
  }
  if (value === 0) {
    sovaImg.style.top = 10 + "%";
  }
});

var imported = document.createElement("script");
imported.src = "./agents.mjs";
document.head.appendChild(imported);

// FUNCTION ----------------------------------------------------->
function closeMenu() {
  hamburger.classList.remove("active");
  navMenu.classList.remove("active");
  bar.forEach((el) => {
    el.classList.remove("active");
  });
}

function addBtn0(n) {
  switch (n) {
    case 0:
      abilitiesBtn[0].classList.add("animate");
      abilitiesBtn[1].classList.remove("animate");
      abilitiesBtn[2].classList.remove("animate");
      abilitiesBtn[3].classList.remove("animate");
      break;
    case 1:
      abilitiesBtn[1].classList.add("animate");
      abilitiesBtn[0].classList.remove("animate");
      abilitiesBtn[2].classList.remove("animate");
      abilitiesBtn[3].classList.remove("animate");
      break;
    case 2:
      abilitiesBtn[2].classList.add("animate");
      abilitiesBtn[0].classList.remove("animate");
      abilitiesBtn[1].classList.remove("animate");
      abilitiesBtn[3].classList.remove("animate");
      break;
    case 3:
      abilitiesBtn[3].classList.add("animate");
      abilitiesBtn[0].classList.remove("animate");
      abilitiesBtn[1].classList.remove("animate");
      abilitiesBtn[2].classList.remove("animate");
      break;
  }
}
