import { CharacterData } from "./data/character-data";
import { CharacterSheet } from "./sheets/character-sheet";
import { NpcData } from "./data/npc-data";
import { NpcSheet } from "./sheets/npc-sheet";
// import { VehicleData } from "./data/vehicle-data";
// import { TrapData } from "./data/trap-data";
import { WeaponData } from "./data/weapon-data";
import { WeaponSheet } from "./sheets/weapon-sheet";
import { ArmorData } from "./data/armor-data";
import { ArmorSheet } from "./sheets/armor-sheet";
import { AmmoData } from "./data/ammo-data";
import { AmmoSheet } from "./sheets/ammo-sheet";
import { ConsumableData } from "./data/consumable-data";
import { ConsumableSheet } from "./sheets/consumable-sheet";
import { CyberwareData } from "./data/cyberware-data";
import { CyberwareSheet } from "./sheets/cyberware-sheet";
import { GearData } from "./data/gear-data";
import { GearSheet } from "./sheets/gear-sheet";
import { ModificationData } from "./data/modification-data";
import { ModificationSheet } from "./sheets/modification-sheet";

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.character = CharacterData;
  CONFIG.Actor.dataModels.npc = NpcData;
  CONFIG.Item.dataModels.weapon = WeaponData;
  CONFIG.Item.dataModels.armor = ArmorData;
  CONFIG.Item.dataModels.ammo = AmmoData;
  CONFIG.Item.dataModels.consumable = ConsumableData;
  CONFIG.Item.dataModels.cyberware = CyberwareData;
  CONFIG.Item.dataModels.gear = GearData;
  CONFIG.Item.dataModels.modification = ModificationData;

  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Actor,
    "falloutpnp",
    CharacterSheet,
    {
      types: ["character"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Actor,
    "falloutpnp",
    NpcSheet,
    {
      types: ["npc"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    WeaponSheet,
    {
      types: ["weapon"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    AmmoSheet,
    {
      types: ["ammo"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    ConsumableSheet,
    {
      types: ["consumable"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    CyberwareSheet,
    {
      types: ["cyberware"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    GearSheet,
    {
      types: ["gear"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    ModificationSheet,
    {
      types: ["modification"],
      makeDefault: true
    }
  );
  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    Item,
    "falloutpnp",
    ArmorSheet,
    {
      types: ["armor"],
      makeDefault: true
    }
  );
});
