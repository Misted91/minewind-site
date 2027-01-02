// Talent data transcribed from in-game screenshots (Origin update, Dec 2026).
// ORDER MATTERS: share links encode levels by index in each class array — append only, never reorder.
// displayOrder = display order within the tier, aligned with the SWRD talent builder (2027-01-02); display only, indexes unchanged.
window.__MINEWIND_TALENTS__ = {
 "meta": {
  "classes": {
   "Warrior": "Holds supreme command over body and spirit.",
   "Rogue": "Master of ninjutsu and precision.",
   "Wizard": "Master of the mind."
  },
  "reset": "Forget all talents: refunds every talent point, free once per hour.",
  "talentPoints": "1 per global level (+1 at each level up), 31 max at level 30",
  "masteries": [
   "Sword",
   "Mining",
   "Axe",
   "Crafting",
   "Trident",
   "Building",
   "Pickaxe",
   "Farming",
   "Shovel",
   "Logging",
   "Hoe",
   "Digging",
   "Bow",
   "Cooking",
   "Crossbow",
   "Fishing",
   "Unarmed",
   "Taming",
   "Alchemy",
   "Raiding",
   "Fire",
   "Ice",
   "Dragon",
   "Shadow",
   "Undead",
   "Orc",
   "Blood",
   "Nature",
   "Dimension",
   "Beast"
  ],
  "source": "captures d'Aurélien 2026-12-17 (menu X_Misted Level 17)"
 },
 "classes": {
  "Warrior": [
   {
    "name": "Bear Tactic",
    "category": "--> Melee; <-- Acceleration",
    "description": "Melee hits while crouching pull the target toward you instead of knocking it back.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 6,
    "requiresPoints": 0
   },
   {
    "name": "Beefcake",
    "category": "",
    "description": "+1 heart of max health per level.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 3,
    "requiresPoints": 0
   },
   {
    "name": "Carrot Cracker",
    "category": "--> Consume",
    "description": "Eating carrots grants Absorption I/II for 30 seconds.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Farming",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 2,
    "requiresPoints": 0
   },
   {
    "name": "Diamond Fist",
    "category": "--> Melee",
    "description": "Unarmed melee hits, with your fists or anything that isn't a weapon or tool, deal +4/8 damage and apply Weakness I for 2 seconds.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Unarmed",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 5,
    "requiresPoints": 0
   },
   {
    "name": "Grutten",
    "category": "--> Physical Damage Received",
    "description": "Blocking any hit with your shield grants +1 gold heart, until you have 2/4. 1 sec cooldown.",
    "maxLevel": 2,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 1,
    "requiresPoints": 0
   },
   {
    "name": "Shield Bash",
    "category": "--> Physical Damage Received; <-- Melee, Acceleration",
    "description": "Lowering your shield within 5 sec of it taking a hit slams everything in front of you for 7/10 damage, plus 50% of your weapon damage, and Slowness II for 2/4 seconds, unless its stamina ran out meanwhile.",
    "maxLevel": 2,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 0,
    "requiresPoints": 0
   },
   {
    "name": "Weapon Master",
    "category": "--> Melee",
    "description": "+7/14/21% sword and axe damage.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 4,
    "requiresPoints": 0
   },
   {
    "name": "Arrow Catcher",
    "category": "--> Physical Damage Received, Sneak",
    "description": "Start and remain crouching at most 0.3 sec before an arrow hits you to catch it. It deals no damage and lodges in your body. One arrow per crouch.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 3,
    "requiresPoints": 5
   },
   {
    "name": "Berserk",
    "category": "--> Melee",
    "description": "Critical melee hits grant +1 Speed, up to Speed V, for 3/6 seconds. Stacks with Speed you already have.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Axe",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 4,
    "requiresPoints": 5
   },
   {
    "name": "Bull Rush",
    "category": "--> Melee; <-- Melee, Acceleration, Destruction",
    "description": "Melee hits you land while sprinting knock the target far back, apply Slowness III for 2/4 sec, and cut through a cone from where you strike, the way you look: creatures in it take the hit too, and its blocks break. Punching a block while sprinting cuts the same cone into the wall. Drains up to 4 stamina.",
    "maxLevel": 2,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 6,
    "requiresPoints": 5
   },
   {
    "name": "Bulwark",
    "category": "",
    "description": "+20/40/60% stamina.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 0,
    "requiresPoints": 5
   },
   {
    "name": "Ender Affinity",
    "category": "--> Projectile, Teleportation",
    "description": "30/60/90% chance not to use up an ender pearl when you throw it. Ender pearls no longer hurt you.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 1,
    "requiresPoints": 5
   },
   {
    "name": "Mastery of Pain",
    "category": "--> Melee",
    "description": "Damage you take is stored, up to 20. Your next fully charged melee hit adds all of it and empties the store.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 5,
    "requiresPoints": 5
   },
   {
    "name": "Potato Enjoyer",
    "category": "--> Consume",
    "description": "Eating baked potatoes grants Strength I/II for 20 seconds.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Cooking",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 2,
    "requiresPoints": 5
   },
   {
    "name": "Cavalry",
    "category": "--> Melee",
    "description": "While mounted, your melee hits deal +15/30% damage and your mount gets Resistance I/II, which lasts 30 seconds after you dismount.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Taming",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 5,
    "requiresPoints": 10
   },
   {
    "name": "Flesh Quiver",
    "category": "--> Projectile",
    "description": "Shooting a bow or crossbow spends an arrow stuck in your body instead of one from your inventory.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Bow",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 3,
    "requiresPoints": 10
   },
   {
    "name": "Heavy Arrival",
    "category": "--> Teleportation <-- Acceleration",
    "description": "When you teleport, creatures within 6 blocks are knocked away and get Slowness III for 7 seconds.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 1,
    "requiresPoints": 10
   },
   {
    "name": "Iron Will",
    "category": "",
    "description": "Slowness, Blindness, Darkness, Nausea, Levitation and Weakness on you last 25/50/75% shorter.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 6,
    "requiresPoints": 10
   },
   {
    "name": "Orc Blood",
    "category": "<-- Orc",
    "description": "Accumulate 2/4/6 extra Orc Souls.",
    "maxLevel": 3,
    "requiresSkill": {
     "skill": "Orc",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 0,
    "requiresPoints": 10
   },
   {
    "name": "Steak Lover",
    "category": "--> Consume",
    "description": "Eating steak grants Regeneration I/II for 8 seconds.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Cooking",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 2,
    "requiresPoints": 10
   },
   {
    "name": "Uppercut",
    "category": "--> Melee; <-- Acceleration",
    "description": "While you crouch, a fully charged hit launches the target into the air. 3 sec cooldown.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Unarmed",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 4,
    "requiresPoints": 10
   },
   {
    "name": "Animal Rage",
    "category": "--> Melee",
    "description": "+5/10% melee damage for every arrow stuck in you, up to 5 arrows.",
    "maxLevel": 2,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 3,
    "requiresPoints": 15
   },
   {
    "name": "Crit Chain",
    "category": "--> Melee",
    "description": "A critical hit within 3.5 seconds of your last one deals +8/16% damage per chain step, up to 3 steps.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Sword",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 4,
    "requiresPoints": 15
   },
   {
    "name": "Dragon Blood",
    "category": "<-- Dragon",
    "description": "Accumulate 2/4/6 extra Dragon Souls.",
    "maxLevel": 3,
    "requiresSkill": {
     "skill": "Dragon",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 1,
    "requiresPoints": 15
   },
   {
    "name": "Fire Of Eden",
    "category": "<-- Acceleration",
    "description": "When damage breaks your last gold heart, it bursts into holy fire: creatures within 5 blocks are thrown back and set on fire.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 5,
    "requiresPoints": 15
   },
   {
    "name": "Iron Stomach",
    "category": "--> Consume",
    "description": "Food that leaves your hunger bar full grants +1/2 gold hearts, until you have 4.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Cooking",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 2,
    "requiresPoints": 15
   },
   {
    "name": "Second Wind",
    "category": "",
    "description": "Your stamina refills 20/40/60% faster once it starts.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 0,
    "requiresPoints": 15
   },
   {
    "name": "Sunder",
    "category": "--> Melee",
    "description": "Fully charged melee hits on a blocking foe strike their guard like an axe does, draining half its stamina. Critical strikes double stamina damage.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Axe",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 6,
    "requiresPoints": 15
   },
   {
    "name": "Battle Trance",
    "category": "--> Kill",
    "description": "Killing 3 creatures within 10 seconds, with your hits, arrows or summons, grants +1/2 Haste and +1/2 Speed for 8 seconds. Stacks with Haste and Speed you already have.",
    "maxLevel": 2,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 4,
    "requiresPoints": 20
   },
   {
    "name": "Boot Healing Potion",
    "category": "--> Double Sneak; <-- Potion, Projectile",
    "description": "Crouch twice to splash yourself with a reserve Healing II potion from your boot[?]. 10 sec cooldown.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 2,
    "requiresPoints": 20
   },
   {
    "name": "Cleave",
    "category": "--> Melee; <-- Melee",
    "description": "Fully charged axe hits also deal 60/80/100% of their damage to the nearest other foe within 3 blocks of the target.",
    "maxLevel": 3,
    "requiresSkill": {
     "skill": "Axe",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 3,
    "requiresPoints": 20
   },
   {
    "name": "Pack Master",
    "category": "--> Melee, Projectile, Magic Damage",
    "description": "When you deal or take damage, your summons and pets within 12 blocks get Strength I/II for 15 seconds.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Taming",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 5,
    "requiresPoints": 20
   },
   {
    "name": "Pearl Juggler",
    "category": "--> Projectile, Teleportation",
    "description": "Your ender pearl cooldown is halved.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 1,
    "requiresPoints": 20
   },
   {
    "name": "Steadfast Guard",
    "category": "",
    "description": "Your shield shrugs off the first 1/2/3/4/5 hits that would break it when its stamina runs out. The next one gets through. The count starts over after 10 seconds without such hits.",
    "maxLevel": 5,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 0,
    "requiresPoints": 20
   },
   {
    "name": "Vendetta",
    "category": "--> Melee, Projectile, Physical Damage Received, Magic Damage",
    "description": "The last creature to hurt you takes +8/16/24% damage from your hits, arrows, spells and summons. Only you see its red mark.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 6,
    "requiresPoints": 20
   },
   {
    "name": "Adrenaline",
    "category": "",
    "description": "Taking 3 or more damage in a single hit grants Absorption I/II/III for 13 seconds. 15 sec cooldown.",
    "maxLevel": 3,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 4,
    "requiresPoints": 25
   },
   {
    "name": "Commander",
    "category": "",
    "description": "Your summons within 12 blocks of you take 25/50% less damage.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Taming",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 5,
    "requiresPoints": 25
   },
   {
    "name": "Extreme Meat Density",
    "category": "",
    "description": "Take 10/20/30% less explosion damage.",
    "maxLevel": 3,
    "requiresSkill": {
     "skill": "Cooking",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 1,
    "requiresPoints": 25
   },
   {
    "name": "Immovable",
    "category": "--> Acceleration",
    "description": "While blocking with a shield, you can't be knocked back or pulled by gravity effects.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 0,
    "requiresPoints": 25
   },
   {
    "name": "Pearl Swap",
    "category": "--> Teleportation; <-- Teleportation",
    "description": "An ender pearl that lands on or next to a creature swaps your places instead, with no pearl damage to you. Players with PvP off can't be swapped.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 3,
    "requiresPoints": 25
   },
   {
    "name": "True God Apple Enjoyer",
    "category": "--> Consume",
    "description": "Golden apples and enchanted golden apples grant +1/2 extra gold hearts, and your max gold hearts rise by 1/2.",
    "maxLevel": 2,
    "requiresSkill": {
     "skill": "Crafting",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 2,
    "requiresPoints": 25
   },
   {
    "name": "Burning Legion",
    "category": "--> Summon Damage",
    "description": "Hits from your summons and their arrows set the target on fire for 3 seconds and deal +40% to targets already burning.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Taming",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 4,
    "requiresPoints": 30
   },
   {
    "name": "Champion",
    "category": "--> Melee, Projectile, Physical Damage Received, Magic Damage",
    "description": "While exactly one hostile foe is within 10 blocks, you deal 15% more damage to it and take 15% less damage from it.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Sword",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 2,
    "requiresPoints": 30
   },
   {
    "name": "Colossus",
    "category": "",
    "description": "[?]6 hearts of max health. Drawback: you move 20% slower.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 1,
    "requiresPoints": 30
   },
   {
    "name": "Gladiator",
    "category": "--> Melee, Projectile, Magic Damage",
    "description": "+25% damage from your own melee hits. Drawback: your projectiles and spells deal 50% less damage. Summons are unaffected.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Trident",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 3,
    "requiresPoints": 30
   },
   {
    "name": "Speed Demon",
    "category": "--> Melee",
    "description": "Every 5 blocks you sprint without stopping adds +1 Speed and +5 damage to your next melee hit, up to 3 times. Stacks with Speed you already have. Stopping or landing the hit starts over.",
    "maxLevel": 1,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 5,
    "requiresPoints": 30
   },
   {
    "name": "Warlord",
    "category": "--> Melee, Summon Damage",
    "description": "Your summons deal 50% more damage and take 25% less damage. Drawback: your own melee hits deal 25% less damage.",
    "maxLevel": 1,
    "requiresSkill": {
     "skill": "Taming",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 0,
    "requiresPoints": 30
   }
  ],
  "Rogue": [
   {
    "name": "High Ground",
    "category": "--> Arrow",
    "description": "Your arrows deal +10/20/30% damage while you stand at least 4 blocks above the target.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": {
     "skill": "Bow",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 0
   },
   {
    "name": "Hunter's Mark",
    "category": "--> Melee, Arrow",
    "description": "Your arrows mark the creatures they hit for 6 seconds. Your melee hits deal +15/30% damage to any marked creature.",
    "maxLevel": 2,
    "requiresPoints": 0,
    "requiresSkill": {
     "skill": "Bow",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 1
   },
   {
    "name": "Wall Run",
    "category": "--> Melee, Sneak",
    "description": "Crouch in mid-air next to a wall to kick off it where you look, or straight up when you face the wall, to climb it kick by kick. Gives immunity to fall damage for the next landing. Your next melee hit before you land deals double damage.",
    "maxLevel": 1,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 2
   },
   {
    "name": "Fleet Footed",
    "category": "",
    "description": "+5% movement speed per level.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 3
   },
   {
    "name": "Hop Stop",
    "category": "--> Melee",
    "description": "Critical melee hits apply Slowness IV for 1/2/3 seconds.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 4
   },
   {
    "name": "Razor's Edge",
    "category": "--> Melee",
    "description": "Critical hits deal +10% damage per level.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 5
   },
   {
    "name": "Fish Lover",
    "category": "--> Consume",
    "description": "Eating any fish grants Water Breathing and Dolphin's Grace for 45 seconds.",
    "maxLevel": 1,
    "requiresPoints": 0,
    "requiresSkill": {
     "skill": "Fishing",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 6
   },
   {
    "name": "Sharpshooter",
    "category": "--> Arrow",
    "description": "Bow arrows deal 6% more damage per level for every 8 blocks they fly, up to 32 blocks.",
    "maxLevel": 3,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Bow",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 0
   },
   {
    "name": "Keep Lit",
    "category": "--> Melee, Projectile",
    "description": "Your melee and projectile hits on a glowing creature extend its glow by 2/4 sec, up to 15/30 sec.",
    "maxLevel": 2,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 1
   },
   {
    "name": "Bunny Hop",
    "category": "",
    "description": "Each sprint jump gives +1 Speed for 6 sec, and another within them adds one more, up to +1/2/3/4. Stacks with Speed you already have. Phoon's Boon.",
    "maxLevel": 4,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 2
   },
   {
    "name": "Fate Step",
    "category": "--> Melee Damage Received, Sneak <-- Acceleration, Heal",
    "description": "Crouch within 0.8 sec after taking a melee hit to roll about 3 blocks away from the attacker and recover 70% of that hit's damage, or all of it in leather armor or none. 6 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 3
   },
   {
    "name": "Hunter Sight",
    "category": "",
    "description": "Your eyes mutate to counter darkness completely when you step into it. Also gain immunity to Blindness and Darkness.",
    "maxLevel": 1,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 4
   },
   {
    "name": "Pocket Sand",
    "category": "--> Sneak",
    "description": "Crouch on the ground to throw a handful of sand. Creatures in a narrow 4.5 block cone miss 65% of their attacks for 6 seconds, players 15%. 3 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Digging",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 5
   },
   {
    "name": "Angler's Luck",
    "category": "--> Hook <-- Loot",
    "description": "Every fish you catch reels in a second catch.",
    "maxLevel": 1,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Fishing",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 6
   },
   {
    "name": "Crossbow Juggler",
    "category": "--> Projectile",
    "description": "Loading a crossbow also loads 1/2/3 other empty crossbows in your hotbar or offhand, using one normal arrow each.",
    "maxLevel": 3,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Crossbow",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 0
   },
   {
    "name": "Web Slinger",
    "category": "--> Throwing <-- Creation",
    "description": "Snowballs you throw leave a cobweb where they hit.",
    "maxLevel": 1,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 1
   },
   {
    "name": "Vanishing Act",
    "category": "<-- Acceleration, Invisibility",
    "description": "Taking a hit that leaves you below 6 red hearts hides you in the shadows for 10 seconds and knocks back foes within 4 blocks. 30 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 2
   },
   {
    "name": "Pickpocket",
    "category": "--> Melee",
    "description": "Melee hits steal one beneficial potion effect from the target, with its remaining duration. Permanent effects are copied for 30 seconds instead. 4 sec cooldown, spent only on a steal.",
    "maxLevel": 1,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 3
   },
   {
    "name": "Night Prowler",
    "category": "--> Melee",
    "description": "While the light at your feet is 7 or lower, you deal +10/20% melee damage and have Speed I/II.",
    "maxLevel": 2,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 4
   },
   {
    "name": "Bottomless Bandolier",
    "category": "--> Potion",
    "description": "Throwing crafted splash or lingering potions doesn't use them up. Each throw puts them on a 16/14/12/10/8 sec cooldown.",
    "maxLevel": 5,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 5
   },
   {
    "name": "Elixir Juggler",
    "category": "--> Potion",
    "description": "Splash and lingering potions you throw fly 25/50/75/100% farther.",
    "maxLevel": 4,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 6
   },
   {
    "name": "Splash Master",
    "category": "--> Potion",
    "description": "Effects from splash potions you throw last 50/100% longer on everyone they hit. Stacks on top of Increased Potion Duration.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 6
   },
   {
    "name": "Chorus Fruit Lover",
    "category": "--> Teleportation",
    "description": "Chorus fruit becomes untangled and now teleports where you are looking, up to 24 blocks away.",
    "maxLevel": 1,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 5
   },
   {
    "name": "Space Violator",
    "category": "--> Teleportation <-- Acceleration",
    "description": "When you teleport, a rift opens where you left for 2/3 seconds, pulling foes within 7 blocks toward it.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 4
   },
   {
    "name": "Beast Blood",
    "category": "<-- Beast",
    "description": "Accumulate 2/4/6 extra Beast Souls.",
    "maxLevel": 3,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Beast",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 3
   },
   {
    "name": "Head Collector",
    "category": "--> Kill",
    "description": "Every creature you kill gives you +1 gold heart, until you have 2/4/6/8/10.",
    "maxLevel": 5,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 2
   },
   {
    "name": "Opportunist",
    "category": "--> Melee, Projectile, Magic Damage",
    "description": "+10/20/30% damage from your attacks, arrows and spells against enemies with any harmful effect, or on fire, frozen, webbed, bound, silenced or polymorphed.",
    "maxLevel": 3,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 1
   },
   {
    "name": "Loyal Wolf Spirit",
    "category": "<-- Melee, Summon",
    "description": "A loyal wolf spirit follows you and fights by your side. If it dies, it comes back after 60 seconds. The wolf is loyal to the end and is immune to puppet magic.",
    "maxLevel": 1,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Taming",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 0
   },
   {
    "name": "Release The Hounds",
    "category": "<-- Melee, Summon",
    "description": "1/2 more wolf spirits join your pack. Fallen spirits come back one at a time, one every 60 seconds.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": {
     "skill": "Taming",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 0
   },
   {
    "name": "Boot Grenade",
    "category": "--> Potion, Double Sneak <-- Potion, Projectile, Explosion",
    "description": "Crouch twice to lob a grenade from your boot. 18/16/14/12/10 sec cooldown.",
    "maxLevel": 5,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 1
   },
   {
    "name": "Wind Step",
    "category": "--> Jump Sneak",
    "description": "Crouch mid-jump to leap forward on a gust of wind. Gain immunity to fall damage for the next landing. 2.5 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 2
   },
   {
    "name": "Backstabber",
    "category": "--> Melee",
    "description": "+40% melee damage from behind, as one more level of Backstab.",
    "maxLevel": 1,
    "requiresPoints": 20,
    "requiresSkill": {
     "skill": "Sword",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 3
   },
   {
    "name": "Time Traveller",
    "category": "--> Teleportation",
    "description": "When you teleport, your item spell cooldowns are shortened by 2/4 seconds.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 4
   },
   {
    "name": "Bouncing Brew",
    "category": "--> Potion <-- Potion, Projectile",
    "description": "Your splash potions have a 50/100% chance to bounce once and splash again.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 5
   },
   {
    "name": "Huntmaster",
    "category": "--> Arrow",
    "description": "Your arrows deal +30% damage to glowing targets.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": {
     "skill": "Bow",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 0
   },
   {
    "name": "Spell Dodge",
    "category": "--> Magic Damage <-- Teleportation",
    "description": "10/20/30% chance to dodge a spell's damage entirely, blinking you aside, away from where it came from.",
    "maxLevel": 3,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 1
   },
   {
    "name": "Dimensional Theft",
    "category": "--> Teleportation",
    "description": "When you teleport, rip up to 2 gold hearts off every foe within 6 blocks of where you land, and they become yours, until you have 4.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 2
   },
   {
    "name": "Shadow Leap",
    "category": "--> Kill, Sneak <-- Teleportation",
    "description": "Crouch within 1 second after a melee kill to teleport behind the nearest creature within 12 blocks, facing it.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 3
   },
   {
    "name": "Dimension Assassin",
    "category": "--> Melee, Teleportation",
    "description": "After you teleport, your next 5 melee hits within 3 seconds deal +30/60% damage.",
    "maxLevel": 2,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 4
   },
   {
    "name": "Sword Master's Focus",
    "category": "--> Melee, Arrow",
    "description": "Your melee and arrow hits shorten the target's damage immunity by 20%, so the next hit can land sooner. +1 Haste.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": {
     "skill": "Sword",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 0
   },
   {
    "name": "Nimble",
    "category": "--> Physical Damage Received",
    "description": "33% chance to dodge a melee or projectile hit entirely, slipping a step back from the attacker, or aside from the projectile.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 1
   },
   {
    "name": "Shadow Demon",
    "category": "<-- Shadow",
    "description": "You have Strength III at all times. Accumulate 9 extra Shadow Souls.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 2
   },
   {
    "name": "Master of a Thousand Cuts",
    "category": "",
    "description": "+60% attack speed. Drawback: -25% melee damage.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 3
   },
   {
    "name": "Dark Soul",
    "category": "<-- Shadow, Undead, Blood",
    "description": "Accumulate 5 extra Blood, Shadow and Undead Souls.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": {
     "skill": "Undead",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 4
   },
   {
    "name": "Vampirism",
    "category": "--> Melee <-- Heal",
    "description": "Your melee hits heal you for 24% of the damage they deal, twice as much at night.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 5
   },
   {
    "name": "Dice Master",
    "category": "--> Melee, Projectile, Magic Damage",
    "description": "Every hit you deal is doubled or halved, and every hit you take is halved or x1.5. Each roll goes your way 55% of the time.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 6
   }
  ],
  "Wizard": [
   {
    "name": "Riftwalker",
    "category": "--> Dimension + Jump Sneak <-- Dimension, Teleportation",
    "description": "Crouch mid-air to teleport forward, through walls to open space beyond. Consumes 1 Dimension Soul. 10/6/2 sec cooldown. Accumulate 2/4/6 extra Dimension Souls.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 0
   },
   {
    "name": "Wildfire",
    "category": "--> Melee, Projectile, Magic Damage <-- Creation",
    "description": "When you damage a burning foe, its fire leaps to every foe within 3/4 blocks and sets the ground around them alight. 1 sec cooldown.",
    "maxLevel": 2,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 1
   },
   {
    "name": "Improved Flint & Steel",
    "category": "--> Cast <-- Fireball, Magic Damage",
    "description": "Right-click any Flint and Steel to shoot a small fireball for 1/0.6/0.2 durability. It burns what it hits but breaks no blocks. 1/0.6/0.2 sec cooldown. Clicking a block in reach lights it as usual.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 2
   },
   {
    "name": "Inner Fire Soul",
    "category": "<-- Fire",
    "description": "Accumulate 2/4/6 extra Fire Souls.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 3
   },
   {
    "name": "Feather Step",
    "category": "--> Sneak, Jump Sneak",
    "description": "Crouch in mid-air to glide down like a feather, drifting where you look. Crouch again to let go, unless Riftwalker is ready: then it teleports you and you keep gliding.",
    "maxLevel": 1,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 4
   },
   {
    "name": "Green Thumb",
    "category": "<-- Loot",
    "description": "Harvesting ripe crops has a 30/60/90% chance to yield 1 to 5 extra produce.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": {
     "skill": "Farming",
     "level": 3
    },
    "tier": 1,
    "displayOrder": 5
   },
   {
    "name": "Dead Recycling",
    "category": "--> Kill <-- Melee, Projectile, Summon",
    "description": "Zombies and skeletons you kill rise again on your side for 20/40/60 seconds. Up to 2/4/6 at a time.",
    "maxLevel": 3,
    "requiresPoints": 0,
    "requiresSkill": null,
    "tier": 1,
    "displayOrder": 6
   },
   {
    "name": "Thunder Step",
    "category": "--> Teleportation <-- Lightning",
    "description": "When you use any teleport spell, lightning strikes the 1/2 nearest enemies within 6 blocks of where you land.",
    "maxLevel": 2,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Nature",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 0
   },
   {
    "name": "Hexmax",
    "category": "--> Magic Damage",
    "description": "Your spell hits mark foes for 8/16 seconds.",
    "maxLevel": 2,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 1
   },
   {
    "name": "Eternal Flame",
    "category": "--> Fireball <-- Transmutation",
    "description": "Small fireballs that set the ground alight turn it to Netherrack, so the fire burns for all eternity.",
    "maxLevel": 1,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Fire",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 2
   },
   {
    "name": "Inner Ice Soul",
    "category": "<-- Ice",
    "description": "Accumulate 2/4/6 extra Ice Souls.",
    "maxLevel": 3,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Ice",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 3
   },
   {
    "name": "Bread Lover",
    "category": "--> Consume",
    "description": "Eating bread restores 1/2/3 charges of your highest Soul.",
    "maxLevel": 3,
    "requiresPoints": 5,
    "requiresSkill": {
     "skill": "Farming",
     "level": 5
    },
    "tier": 2,
    "displayOrder": 4
   },
   {
    "name": "Meditation",
    "category": "--> Sneak",
    "description": "Crouch and stand still on the ground to restore 1 charge of your emptiest Soul every 4/3 seconds.",
    "maxLevel": 2,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 5
   },
   {
    "name": "Undying Servants",
    "category": "",
    "description": "Your summons within 10 blocks regenerate 1/2 health every 3 seconds.",
    "maxLevel": 2,
    "requiresPoints": 5,
    "requiresSkill": null,
    "tier": 2,
    "displayOrder": 6
   },
   {
    "name": "Nature's Coolant",
    "category": "",
    "description": "While it rains or storms, your item spell cooldowns recover 30% faster.",
    "maxLevel": 1,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 0
   },
   {
    "name": "Elven Blessing",
    "category": "--> Projectile <-- Homing",
    "description": "Your arrows, tridents, snowballs and thrown potions curve toward the nearest marked foe within 12 blocks for 2 seconds. Up to 6 projectiles steer at once.",
    "maxLevel": 1,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 1
   },
   {
    "name": "Thermal Shock",
    "category": "--> Magic Damage",
    "description": "Your fire spells deal +40/80% damage to freezing foes and shatter their freeze.",
    "maxLevel": 2,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Fire",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 2
   },
   {
    "name": "Inner Nature Soul",
    "category": "<-- Nature",
    "description": "Accumulate 2/4/6 extra Nature Souls.",
    "maxLevel": 3,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Nature",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 3
   },
   {
    "name": "Rain Dancer",
    "category": "",
    "description": "While rain falls on you, restore 1 charge of your emptiest Soul every 10/8/6/4 seconds.",
    "maxLevel": 4,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 4
   },
   {
    "name": "Metabolic Enchantment",
    "category": "--> Consume",
    "description": "Potions you drink last 300/600% longer.",
    "maxLevel": 2,
    "requiresPoints": 10,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 3,
    "displayOrder": 5
   },
   {
    "name": "Soul Army",
    "category": "--> Kill, Summon Damage",
    "description": "When your summons kill a creature, restore 1 soul to your emptiest soul type. 6/4 sec cooldown.",
    "maxLevel": 2,
    "requiresPoints": 10,
    "requiresSkill": null,
    "tier": 3,
    "displayOrder": 6
   },
   {
    "name": "Forked Lightning",
    "category": "--> Lightning <-- Lightning",
    "description": "Your lightning forks to 1/2 more enemies within 8 blocks of where it strikes.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Nature",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 0
   },
   {
    "name": "Spell Sponge",
    "category": "",
    "description": "Enemy spells that hit you restore 1 charge of a Soul type they cost. 5/3 sec cooldown.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 1
   },
   {
    "name": "Frozen Shards",
    "category": "--> Kill <-- Magic Damage",
    "description": "Frozen or slowed creatures you kill shatter, hitting others within 6/8 blocks with ice magic for your weapon's damage, and slowing and freezing them for 10/15 seconds.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Ice",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 2
   },
   {
    "name": "Inner Blood Soul",
    "category": "<-- Blood",
    "description": "Accumulate 2/4/6 extra Blood Souls.",
    "maxLevel": 3,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Blood",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 3
   },
   {
    "name": "Touch of Ice",
    "category": "<-- Ice",
    "description": "Standing on ice or snow restores 1 Ice soul every 8/6/4 seconds.",
    "maxLevel": 3,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Ice",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 4
   },
   {
    "name": "Infinity Brew",
    "category": "--> Consume",
    "description": "Drinking crafted potions doesn't empty the bottle. Each sip puts potions on a 10 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 15,
    "requiresSkill": {
     "skill": "Alchemy",
     "level": 10
    },
    "tier": 4,
    "displayOrder": 5
   },
   {
    "name": "Soul Collector",
    "category": "--> Kill",
    "description": "Kills have a 15/30% chance to restore 1 charge of your highest Soul.",
    "maxLevel": 2,
    "requiresPoints": 15,
    "requiresSkill": null,
    "tier": 4,
    "displayOrder": 6
   },
   {
    "name": "Ride The Lightning",
    "category": "--> Lightning <-- Teleportation",
    "description": "While you crouch, your lightning striking within 24 blocks carries you to it. Its bolt and fire can't hurt you.",
    "maxLevel": 1,
    "requiresPoints": 20,
    "requiresSkill": {
     "skill": "Nature",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 0
   },
   {
    "name": "Unstable Blink",
    "category": "--> Teleportation <-- Destruction, Explosion",
    "description": "When you teleport, the spot you left explodes 1 second later, breaking blocks. Never hurts you.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 1
   },
   {
    "name": "Quantum Recall",
    "category": "--> Teleportation, Sneak <-- Teleportation",
    "description": "Within 3 seconds after you teleport, crouch to return to where you left. Once per teleport.",
    "maxLevel": 1,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 2
   },
   {
    "name": "Inner Undead Soul",
    "category": "<-- Undead",
    "description": "Accumulate 2/4/6 extra Undead Souls.",
    "maxLevel": 3,
    "requiresPoints": 20,
    "requiresSkill": {
     "skill": "Undead",
     "level": 15
    },
    "tier": 5,
    "displayOrder": 3
   },
   {
    "name": "Brimming",
    "category": "--> Magic Damage",
    "description": "While every Soul you have is full, your spells deal +15/30% damage. The spell's own cost still counts as full.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 4
   },
   {
    "name": "Purifying Touch",
    "category": "--> Heal",
    "description": "Your heals also cleanse one harmful effect from the target. 4/2 sec cooldown.",
    "maxLevel": 2,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 5
   },
   {
    "name": "Safety Pockets",
    "category": "--> Lightning, Explosion, Magic Damage",
    "description": "Your summons can't be hurt by your own spells, explosions or lightning, and your lightning doesn't set them on fire.",
    "maxLevel": 1,
    "requiresPoints": 20,
    "requiresSkill": null,
    "tier": 5,
    "displayOrder": 6
   },
   {
    "name": "Soul Wizard",
    "category": "--> Cast",
    "description": "When you run out of souls, spells cost 2 food shanks per soul instead.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 0
   },
   {
    "name": "Implosion",
    "category": "--> Explosion <-- Acceleration",
    "description": "A moment after your explosions, creatures within 5 blocks are pulled into the blast instead of thrown out.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 1
   },
   {
    "name": "Return To Energy",
    "category": "--> Kill <-- Heal",
    "description": "Killing a summon of another player or a mob with your hits, arrows, spells or lightning heals you for 4 health and restores 2 Soul charges to your emptiest Soul, a random one on a tie.",
    "maxLevel": 1,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 2
   },
   {
    "name": "Inner Dimension Soul",
    "category": "<-- Dimension",
    "description": "Accumulate 2/4/6 extra Dimension Souls.",
    "maxLevel": 3,
    "requiresPoints": 25,
    "requiresSkill": {
     "skill": "Dimension",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 3
   },
   {
    "name": "Static Snare",
    "category": "--> Lightning",
    "description": "When your lightning strikes, foes within 4 blocks get Slowness II for 5/10 seconds.",
    "maxLevel": 2,
    "requiresPoints": 25,
    "requiresSkill": {
     "skill": "Nature",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 4
   },
   {
    "name": "Necrotic Link",
    "category": "--> Heal",
    "description": "Healing you cast on yourself also heals your summons within 32 blocks for 50/100% of the amount.",
    "maxLevel": 2,
    "requiresPoints": 25,
    "requiresSkill": null,
    "tier": 6,
    "displayOrder": 5
   },
   {
    "name": "Demolitionist",
    "category": "--> Explosion",
    "description": "Explosions deal +10% damage per level.",
    "maxLevel": 5,
    "requiresPoints": 25,
    "requiresSkill": {
     "skill": "Mining",
     "level": 15
    },
    "tier": 6,
    "displayOrder": 6
   },
   {
    "name": "Blood Wizard",
    "category": "--> Cast",
    "description": "When you run out of souls and food, spells cost 1 heart per soul instead. Never takes you below half a heart.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 0
   },
   {
    "name": "Event Horizon",
    "category": "--> Sneak <-- Acceleration",
    "description": "While you crouch, you pull creatures within 7 blocks toward you. Drawback: costs 1 food point every second.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 1
   },
   {
    "name": "Fire Demon",
    "category": "--> Melee, Projectile, Magic Damage <-- Fire",
    "description": "You are immune to fire and lava, and your melee hits set foes ablaze for 3 seconds. Accumulate 7 extra Fire Souls. Your fire spells deal +20% damage, and their cooldowns are 4 seconds shorter. Drawback: in water or rain, you deal 10% less damage.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": {
     "skill": "Fire",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 2
   },
   {
    "name": "Archmage",
    "category": "--> Melee, Arrow, Lightning, Magic Damage",
    "description": "Your spells and lightning deal +50% damage. Drawback: your melee and arrow damage is reduced by 25%.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 3
   },
   {
    "name": "Mana Shield",
    "category": "",
    "description": "Taking damage spends 1 charge of your fullest Soul to reduce that hit by 50%. 2 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 4
   },
   {
    "name": "Ancient Wizard",
    "category": "--> Cast",
    "description": "Black Hole no longer costs a Dragon Egg.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": {
     "skill": "Dragon",
     "level": 20
    },
    "tier": 7,
    "displayOrder": 5
   },
   {
    "name": "Satan",
    "category": "<-- Transmutation, Explosion, Magic Damage",
    "description": "A lethal hit instead drains 6 random Souls, leaves you at 6 health with Resistance VI for 6 seconds, sets off a cursed blast, and fires charged curse skulls all around. 55 sec cooldown.",
    "maxLevel": 1,
    "requiresPoints": 30,
    "requiresSkill": null,
    "tier": 7,
    "displayOrder": 6
   }
  ]
 }
};
