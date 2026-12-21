function defineSchema() {
  const fields = foundry.data.fields;
  return {
    biography: new fields.HTMLField({ initial: "" }),
    attributes: new fields.SchemaField({
      strength: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      perception: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      endurance: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      charisma: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      intelligence: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      agility: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      }),
      luck: new fields.NumberField({
        required: true,
        nullable: false,
        integer: true,
        initial: 5
      })
    })
  };
}

export class CharacterData extends foundry.abstract.TypeDataModel<
  ReturnType<typeof defineSchema>,
  Actor.Implementation
> {
  static defineSchema = defineSchema;
}
