/* changelog-data.js — Minewind patch notes, summarized from the official
   changelog (https://minewind.com/changelog/). Newest first.
   Each entry has a stable id (date + slug) so automated updates can detect
   new entries without duplicates. See README.md "Changelog updates". */
window.__CHANGELOG__ = {
  source: 'https://minewind.com/changelog/',
  updated: '2026-12-31',
  entries: [
    {
      id: '2026-12-31-monster-waves-railgun-and-fixes',
      date: '2026-12-31',
      title: 'Monster Waves, Railgun & fixes',
      summary: 'Monster Waves are shorter and scored by kills, Railgun hits players 25% harder, Mass Polymorph gets a 30 second cooldown, plus fixes.',
      points: [
        'Monster Waves: half as many monster kills are needed for each wave, and a wave lasts at most 2.5 minutes instead of 5. Places now go by kills instead of damage, with tougher monsters counting for more, and dying during Monster Waves costs a third of your points. The last monsters of a wave glow and fresh ones come to you.',
        'Mass Polymorph now has a 30 second cooldown. Railgun reaches less far to the sides and hits players 25% harder. Eye of Zeus bolts only hit the cursed player, no longer the people around them.',
        'Spell explosions and destruction were reworked: Black Hole leaves a smaller hole and Meteor Storm digs less.',
        'Fixes: arrows drifting sideways while strafing and missing when they should hit since the 26.3 update, Aegis ending (and overcharging) when you and the one you protect are hit by the same blast, Fire of Eden pushing players with Knockback Immunity, Dragon Leap not working after dying at spawn and working in the Labyrinth, putting on armor with a right click also casting the off-hand spell, ominous potions doing nothing in claims, and maps in many frames not going into another frame. Immovable no longer makes the anvil sound.',
        'Monster Waves, villager crowds and big mob farms should lag less.'
      ]
    },
    {
      id: '2026-12-29-magic-disrupt-and-fixes',
      date: '2026-12-29',
      title: 'Magic Disrupt & fixes',
      summary: 'Magic Disrupt now also stops dragon egg spells, Parrot Form no longer dies in one hit, plus fixes.',
      points: [
        'Magic Disrupt now also stops spells cast with a Dragon Egg: Black Hole, Meteor Storm, Life Swap, Static Field and Mass Polymorph.',
        'Parrot Form no longer dies in one hit: your own health, armor and totems count.',
        'Bind, Reduce Heal, other curse effects and Heightened Senses now show with Particles on Decreased or Minimal.',
        'Fixes: respawn beds turning into regular beds when placed, Eye of Zeus hitting you after landing or dropping into water or lava, gliding by spamming jump while cursed by Wing Eater, weapon-strike spells (Sonic Slash, Earth Spikes, thrown daggers) losing Bind and other curses on item swap, Immovable not holding against your own Tornado, Berry Bush not growing through snow and grass, and rejoining inside the Abyssal Event world after leaving there.',
        'Less lag from bow skeletons and from villagers that fell out of the world.'
      ]
    },
    {
      id: '2026-12-27-spell-effects-and-fixes',
      date: '2026-12-27',
      title: 'Spell effects & fixes',
      summary: 'Spells keep the effects they were cast with, spell effects show their own particles, Tornado has a new look, plus fixes.',
      points: [
        'Spells now keep the effects they were cast with: swapping gear mid-spell no longer adds or strips effects, and effects on a spell show with their own particles so you can read what is coming at you.',
        'Tornado has a new look.',
        'Damage that goes straight to health now shows on the hearts over heads and as damage numbers; Wither and poison ticks show numbers too.',
        'Fixes: maps showing up blank, Meteor Storm fireballs getting stuck or bunching up (mostly over a Black Hole), and health bars left floating after a player logs out.'
      ]
    },
    {
      id: '2026-12-26-force-field-and-fixes',
      date: '2026-12-26',
      title: 'Force Field & fixes',
      summary: 'Force Field now follows its caster for longer on a longer cooldown, crouch moves are blocked while polymorphed and in the labyrinth, plus fixes.',
      points: [
        'Polymorphed players can no longer get out with Quickstep or any other crouch move, and crouch moves (Riftwalker, Backtrack, Quickstep, Web Step, Shadow Leap, Recall, Grug Charge) no longer work in the labyrinth.',
        'Force Field now follows its caster and lasts 12 seconds (was 6), on a 20 second cooldown (was 8.8); it no longer pushes your own mount. Some more balance changes were made.',
        'Bear Tactic no longer pulls players who have Knockback Immunity, and Tornado now works with Solar Winds.',
        'Spongebob boots now dry seagrass and kelp too; Bone Path no longer digs out a nether portal\'s frame; camel husks and parched no longer spawn in claims that keep monsters out.',
        'Falling into the void under chill spawn puts you back at chill spawn, and summons there no longer get struck without end by Eye of Zeus with Chaos Curse.'
      ]
    },
    {
      id: '2026-12-23-polymorph-and-fixes',
      date: '2026-12-23',
      title: 'Polymorph & fixes',
      summary: 'Polymorph no longer sets up one-shots, effect arrows are back to their old durations, plus fixes.',
      points: [
        'Polymorph no longer turns players into one-shots: the hit that breaks it deals its normal damage with armor counted, and Fatal Strike no longer executes a polymorphed player just because the animal has little health. Sneaking while polymorphed into a horse or similar no longer yanks your view.',
        'Levitation arrows work again, and other special-effect arrows and lingering potions last their full time again. Slow, Poison and Cripple arrow effects are back to about 2.5, 2.7 and 11 seconds (they had been lasting over 16 seconds since Dec 19).',
        'Ball Lightning no longer flies through a player standing still, and quick follow-up hits (a stronger hit right after a weaker one) add their extra damage again.',
        'Death Claw no longer grabs its own user; Dead Recycling now also raises bogged and parched; Eye of Zeus no longer strikes players sitting on a cushion or in a minecart on a rail.',
        'Cushions stay put when you switch servers or log out while sitting on one, and chests, barrels, doors and the item in your hand work right away after switching servers.',
        '267 more blocks can be picked as a claim icon, and the glow on an event\'s top three stays through parrot, cat or bat form.',
        'Cooldowns no longer look restarted when something shortens them (e.g. Nature\'s Coolant in the rain); mob arrows and Infinity bow arrows disappear after 15 seconds to reduce lag.'
      ]
    },
    {
      id: '2026-12-22-hoppers-pickpocket-and-fixes',
      date: '2026-12-22',
      title: 'Hoppers, Pickpocket & fixes',
      summary: 'Pickpocket now copies potion effects, Magic Disrupt only stops soul-cost magic, hopper farms are safer, plus fixes.',
      points: [
        'Big hopper farms can no longer lose their items or have their crafters reset, and hoppers cause less lag.',
        'Pickpocket now copies potion effects from players instead of stealing them, so the victim keeps their potions.',
        'Experimental balance changes were added; feedback and bug reports are welcome.',
        'Furnaces, smokers, blast furnaces and brewing stands no longer burn items with lore as fuel, and lore items can no longer be composted by accident.',
        'Magic Disrupt now only stops magic that costs souls: the Jump Rod, plain cooldown spells and dragon egg spells work through it again.',
        'The castle trader now restocks every 3 to 5 hours.',
        'Fire Shotgun, Multiflame and Fire Hand fireballs no longer fly through blocks.',
        'A labyrinth start no longer leaves players near a Dimension Lock wearer behind, and labyrinths are no longer built from copper bars, chains or lanterns that players could get stuck in.',
        'Fixes: cancelling a trade turning several replenishing potions into one, Dimension Lock leaving a hanging chat line and endless sound, Eternal Flame affecting candles and campfires, Spongebob not removing water over magma and soul sand, a hotbar slot showing another slot\'s item (and Q throwing an item that was not shown), Blood Soup eating a switched-to stack of bowls or leaving a bowl when drunk from the off hand.'
      ]
    },
    {
      id: '2026-12-21-eye-of-zeus-rework-and-fixes',
      date: '2026-12-21',
      title: 'Eye of Zeus rework & fixes',
      summary: 'Eye of Zeus reworked with a warning before it strikes, claims protect more creatures, plus fixes.',
      points: [
        'Eye of Zeus reworked: bolts now wait until you have been off the ground for 2 seconds, with building thunder and spark warnings, then strike twice as fast.',
        'Eye of Zeus curse now lasts 2/3/4 seconds and only wears off after you have stayed on the ground that long; it no longer strikes players in lava, powder snow or cobwebs, on ladders, slabs, vines or scaffolding, or riding a mount that is on the ground.',
        'Claims now protect copper, iron and snow golems, allays, fish, squid, dolphins, bats and sulfur cubes from untrusted players, like animals.',
        'Magic Disrupt now also silences Ice Cube and Giant Snowball shots.',
        'More server performance improvements, with fewer lag spikes.',
        'Fixes: Fox Hunt rewards and scoreboard missing players who came to spawn during the hunt, sulfur cubes turning invisible when a claim blocked bucketing them, Aegis getting stuck after its target was bucketed and its targets still taking knockback, Marker glow stuck on armor stands.'
      ]
    },
    {
      id: '2026-12-20-damage-cooldown-and-fixes',
      date: '2026-12-20',
      title: 'Damage cooldown & fixes',
      summary: 'Lava and fast repeated hits no longer bypass the damage cooldown, your PvP tag now survives relogs, plus a round of fixes.',
      points: [
        'Lava no longer ignores the damage cooldown (it could kill within a second), and fast repeated hits no longer slip past it either.',
        'Your PvP tag now stays when you relog or get kicked.',
        'Relaunched arrows (Falken Blitz, Chain Shot, Bow of Aion, parry, reflect) no longer fly sideways; Falken Blitz now fires a multishot crossbow\'s side arrows too.',
        'Free-For-All now rewards players who joined spawn after it started, event results show in the right order, and Polymorph no longer makes creatures and shopkeepers disappear.',
        'Faster server restarts and some lag spikes fixed.',
        'Fixes: kicks for "Invalid move player packet received", Eye of Zeus / Limp String / Fall Damage Amplifier staying on after death, Dead Recycling\'s risen mobs dying right after a healing potion, an off-hand Proof of Valor using up the whole stack, some players locked out by a saved-data check, some chests that could not be opened, some Knockback Immunity essences not working.'
      ]
    },
    {
      id: '2026-12-19-26-3-update-and-fixes',
      date: '2026-12-19',
      title: '26.3 update & fixes',
      summary: 'Updated to 26.3 with Mace and Spear masteries, 150 new infinity blocks, and a long list of fixes.',
      points: [
        'Updated to 26.3. Mace and Spear masteries added; Midas releases can now drop spears and maces, with maces dropping half as often as before.',
        'Added 150 new infinity blocks.',
        'Spell cooldowns now only affect items with the same spell, not every item of that type.',
        'Claims: riding, leashing and unleashing animals now need Public Ranch, like naming and killing them.',
        'Anticheat now handles the new movement: wind charges, Wind Burst, breezes, spear charges, happy ghasts, boats on blue ice and crossing cobwebs with Weaving.',
        'Monster Waves: the sidebar now shows your damage, which is what rewards are based on. Votes no longer give "Shulker of" boxes.',
        'Spears can now be sharpened (they now press the sharpening anvil buttons); infinity blocks placed from a distance give building XP; ItemGuard keeps guarded items off shelves.',
        'Web Slinger web replaces snow and grass where the snowball lands; Eye of Zeus no longer strikes players in water; Knockback Immunity no longer stops your own Wind Burst; one-shot protection no longer holds back a fast, fully charged follow-up crit.',
        'Swift Sneak now rolls on leggings instead of boots; Wing Eater rolls a soul like the other Midas weapons; Dead Recycling also raises zombies and skeletons killed with arrows or thrown potions; Chorus Fruit Lover takes you where you look, through walls, up to 24 blocks away.',
        'Less lag: fixed long freezes from nether portal trips, map walls and the first spell explosion after a restart.',
        'Fixes: labyrinth event trapping everyone in walls, spell explosions (e.g. Dragon Leap) hurting their caster since 26.3, /party leaving fights instantly, Riftwalker/blinks entering claims with spells off, losing extra hearts when switching servers, Bunny Hop stacking Speed up to X through relogs, Dragon Leap stopping until gear was re-equipped, Wind Step triggering on fences/walls/flower pots/snow, elytra take-off while holding Invisibility Cloak, Spell Dodge / Nimble / Ender Displacement dodging your own spells, arrows and pearls, Metabolic Enchantment vs Turtle Master and other capped potions, new event keys not stacking, punching with a bow training Bow mastery, overhead chat losing color after the first line, Implosion pulling players with PvP off, Bloodlust aura not showing, Parrot Form negating damage on some servers, spawning inside blocks or in the air, claim trust menu breaking with a crowd nearby.'
      ]
    },
    {
      id: '2026-12-15-balance-and-fixes',
      date: '2026-12-15',
      title: 'Balance & fixes',
      summary: 'First balance pass after Origin: Eye of Zeus nerfed, talent effects now stack with gear, plus a long list of fixes.',
      points: [
        'Eye of Zeus damage reduced by 30%.',
        'Speed, Haste and Strength from talents now stack on top of the same effect from gear/essences, up to the effect cap.',
        'Bunny Hop: each sprint jump grants +1 Speed for 6 seconds.',
        'Burning Legion is now a one-level capstone with its old level 2 power.',
        'Thrown potions with lore are no longer consumed; 30s cooldown instead (shorter with Bottomless Bandolier).',
        'Dimensional Theft now fills gold hearts up to 4.',
        'Increased Lightning Damage also boosts Lightning Strike, Chaos Curse and Condensed Lightning.',
        'Events rotate fairly (each event runs once before repeating; restarts no longer reset the rotation); AFK in the fishing event no longer costs your fish.',
        'Lag: ten causes of lag spikes fixed, more coming.',
        'Fixes: Exp Gain Boost V (+20% exp per level), Dragon Leap hover kick, Wind Step on carpets, Concentrated Bear Mace blind, splash potions pushing Resistance past its cap, Iron Will vs Proximity Blind, Falken Blitz potion/arrow issues, Limp String / Fall Damage Amplifier / Eye of Zeus persisting after death or logout, duplicating shopkeepers, a rare rejoin kick.'
      ]
    },
    {
      id: '2026-12-14-exp-and-fixes',
      date: '2026-12-14',
      title: 'Exp rework & fixes',
      summary: 'Exp gain capped and Training Sword toned down, the day after Origin launched.',
      points: [
        'Exp gain from gear now caps at +100%, down from +250%.',
        'Training Sword: from +60% on all exp while held to +30% exp from its own hits.',
        'Fixed the exp gain essence doing nothing since the update.',
        'Fixes: talent bonuses (attack speed, health, speed, absorption) persisting on other servers, Hunter Sight night vision, Knockback Immunity / Immovable vs spell explosions, beds and respawn anchors, Feather Step glide vs pulls, Bow of Aion volley turning into giant snowballs, Death Claw and Railgun bypassing one-shot protection, Death Claw crit ~50% stronger than intended, Backstab showing as Backstab I, event scoreboards, Black Hole pull stalling.'
      ]
    },
    {
      id: '2026-12-13-tempest-part-iii-origin',
      date: '2026-12-13',
      title: 'Tempest Part III – Origin',
      summary: 'Major update. Full details on the official Origin page.',
      points: [],
      url: 'https://minewind.com/origin/'
    },
    {
      id: '2026-09-05-fixes',
      date: '2026-09-05',
      title: 'Fixes',
      summary: 'Teleport, cooldown and replication fixes.',
      points: [
        'Ice Wall removed from Ice Prison.',
        'Fixes: tutorial teleport missing its PvP delay, Ender Pearl Dispenser triggering teleport effects when bound, item cooldown inconsistencies across re-equips/respawns/joins, guests interacting with Respawn Anchors in claims, Shoot Web / Ice Prison / Bone Spirit / Rabid Rabbits not fully replicating on Falken and Chain Shot.'
      ]
    },
    {
      id: '2026-07-12-throwing-dagger',
      date: '2026-07-12',
      title: 'Throwing Dagger',
      summary: 'Small balance tweak.',
      points: ['Throwing Dagger can no longer be silenced.']
    },
    {
      id: '2026-06-18-fixes',
      date: '2026-06-18',
      title: 'Fixes',
      summary: 'Health display and a few essence fixes.',
      points: [
        'Elder Branch now only activates on a full swing.',
        'Fixes: Vampire Strike draining floating text, Ghost Block unaffected by Bind, healthbar desync with some healing effects.'
      ]
    },
    {
      id: '2026-05-11-health-bar',
      date: '2026-05-11',
      title: 'Health bar rework',
      summary: 'Overhead health bar reworked with new options.',
      points: [
        'New /compass options: toggle health bar visibility, adjust damage number size and duration, or disable it entirely.',
        'Fixed health showing in the wrong places on newer Minecraft versions.'
      ]
    },
    {
      id: '2026-03-18-blood-drain',
      date: '2026-03-18',
      title: 'Blood Drain buff',
      summary: 'Blood Drain strengthened across the board.',
      points: [
        'Blood Drain: increased range, damage and cooldown; slightly reduced life cost; slight pure damage added to its health-fraction damage.',
        'Fixed the main-hand spell casting when placing blocks from the offhand.'
      ]
    },
    {
      id: '2026-03-17-balance-and-fixes',
      date: '2026-03-17',
      title: 'Balance & fixes',
      summary: 'Cooldown tweaks on several spells and essences.',
      points: [
        'Deep Freeze now freezes each target only once per cast; its cooldown is lower.',
        'Lowered cooldowns: Rage of Zeus, Condensed Lightning. Bite Back: lower activation damage threshold, slightly higher cooldown.',
        'Blood Drain now requires an unobstructed line of sight.',
        'Raising a shield now dispels full invisibility.',
        'Fixes: knockback immunity vs Punch bows, Levitation in claims, Ignoble Steed Egg lore, Increased Velocity and Safe Teleport missing from the Chaos Key, Rage of Zeus not accumulating 2 Nature souls, held spell casting at the Stonecutter.'
      ]
    },
    {
      id: '2026-02-18-fire-soul',
      date: '2026-02-18',
      title: 'Fire Soul',
      summary: 'Small quality-of-life change.',
      points: ['Using Fire Soul now grants temporary Fire Resistance.']
    },
    {
      id: '2026-02-13-jump-rod-fire-spiral',
      date: '2026-02-13',
      title: 'Jump Rod & Fire Spiral',
      summary: 'Two essence tweaks.',
      points: [
        'Jump Rod now prevents fall damage on landing.',
        'Fire Spiral no longer damages the caster and deals slightly increased damage.'
      ]
    },
    {
      id: '2026-02-06-fixes',
      date: '2026-02-06',
      title: 'Fixes',
      summary: 'Two small fixes.',
      points: ['Fixed Bind not working on Quickstep; frogs no longer lay frogspawn in claims.']
    },
    {
      id: '2025-10-02-lab-fixes',
      date: '2025-10-02',
      title: 'Lab fixes',
      summary: 'Pressure plate fixes in the Lab.',
      points: [
        'Fixed Infinity Honey not placing up close.',
        'Fixed some Lab pressure plates not working; improved their jump consistency.'
      ]
    },
    {
      id: '2025-07-11-balance-and-fixes',
      date: '2025-07-11',
      title: 'Balance & fixes',
      summary: 'Anti-cheat false positives and a few balance changes.',
      points: [
        'Curse of Fangs: reduced duration and damage.',
        'Entangling Roots now only entangles once per root.',
        '/itemguard is always ON when joining or switching servers.',
        'Fixes: anti-cheat false positives from dense monster groups, flying mounts not poofing when hopping to another mount mid-flight, "Edit by Magic" notification spam.'
      ]
    },
    {
      id: '2025-06-20-commands',
      date: '2025-06-20',
      title: 'Commands',
      summary: 'Chat command fixes.',
      points: ['Fixed /unmute completions; /chatlevel command re-added.']
    },
    {
      id: '2025-06-11-edit-by-magic',
      date: '2025-06-11',
      title: 'Edit by Magic',
      summary: 'New flag option.',
      points: ['Added a third "edit by magic" flag option: allow infinity blocks only.']
    },
    {
      id: '2025-06-09-claims',
      date: '2025-06-09',
      title: 'Claims',
      summary: 'Claim setting for spell block editing.',
      points: [
        'Claims can now allow/disallow block editing by spells and magic.',
        'Fixed bad potion effects applying to animals under claim protection.'
      ]
    },
    {
      id: '2025-05-04-sharpening-and-fixes',
      date: '2025-05-04',
      title: 'Sharpening & fixes',
      summary: 'Anvil costs rebalanced.',
      points: [
        'Sharpening anvil costs slightly rebalanced.',
        'Fixes: unbreakable items placeable on chill spawn, lag from Snow infinity block combos, items not stacking or not accepted by traders.'
      ]
    },
    {
      id: '2025-03-28-rage-of-zeus',
      date: '2025-03-28',
      title: 'Rage of Zeus',
      summary: 'Cooldown nerf.',
      points: ['Increased Rage of Zeus cooldown.']
    }
  ]
};
