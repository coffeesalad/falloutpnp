import type { CharacterData } from "../data/character-data";
import type { NpcData } from "../data/npc-data";
import type { VehicleData } from "../data/vehicle-data";
import type { TrapData } from "../data/trap-data";
import type { WeaponData } from "../data/weapon-data";
import type { ArmorData } from "../data/armor-data";
import type { AmmoData } from "../data/ammo-data";
import type { ConsumableData } from "../data/consumable-data";
import type { CyberwareData } from "../data/cyberware-data";
import type { GearData } from "../data/gear-data";
import type { ModificationData } from "../data/modification-data";

declare module "fvtt-types/configuration" {
  interface DataModelConfig {
    Actor: { 
      character: typeof CharacterData;
      npc: typeof NpcData;
      vehicle: typeof VehicleData;
      trap: typeof TrapData;
    };
    Item: {
      weapon: typeof WeaponData;
      armor: typeof ArmorData;
      ammo: typeof AmmoData;
      consumable: typeof ConsumableData;
      cyberware: typeof CyberwareData;
      modification: typeof ModificationData;
      gear: typeof GearData;
    };
  }
}
