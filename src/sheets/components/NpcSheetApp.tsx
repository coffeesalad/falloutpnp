import React, { useState } from "react";
import styles from "./NpcSheetApp.module.scss";
import { localize } from "../../i18n";
import { modifier, fmtMod } from "./NpcSheetApp.logic";

export function NpcSheetApp({ actor }: { actor: Actor.Implementation }) {
  const system = actor.system;
  const attrs = system.attributes;
  const [chatMessage, setChatMessage] = useState("");

  const updateAttribute = (key: "strength" | "perception" | "endurance" | "charisma" | "intelligence" | "agility" | "luck", value: number) => {
    actor.update({ system: { attributes: { [key]: value } } } as any);
  };

  const updateThreatLevel = (value: number) => {
    actor.update({ system: { threatLevel: value } } as any);
  };

  const updateBiography = (value: string) => {
    actor.update({ system: { biography: value } } as any);
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;
    ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content: chatMessage
    });
    setChatMessage("");
  };

  // derived purely from current doc state — recomputed every render, no local state needed
  const total = attrs.strength + attrs.perception + attrs.endurance + attrs.charisma + attrs.intelligence + attrs.agility + attrs.luck;
  const totalMod = modifier(attrs.strength) + modifier(attrs.perception) + modifier(attrs.endurance) + modifier(attrs.charisma) + modifier(attrs.intelligence) + modifier(attrs.agility) + modifier(attrs.luck);

  return (
    <div className={styles.sheet}>
      <h1>{actor.name}</h1>
      <div className={styles.attributes}>
        {(["strength", "perception", "endurance", "charisma", "intelligence", "agility", "luck"] as const).map((key) => (
          <label className={styles.attributeLabel} key={key}>
            {localize(`falloutpnp.Attributes.${key}`)}
            <input
              type="number"
              value={attrs[key]}
              onChange={(e) => updateAttribute(key, Number(e.target.value))}
            />
            <span className={styles.modifier}>{fmtMod(modifier(attrs[key]))}</span>
          </label>
        ))}
      </div>
      <div className={styles.totals}>
        <span>
          {localize("falloutpnp.Sheet.Total")}: {total}
        </span>
        <span>
          {localize("falloutpnp.Sheet.TotalMod")}: {fmtMod(totalMod)}
        </span>
      </div>
      <label className={styles.attributeLabel}>
        {localize("falloutpnp.Sheet.Biography")}
        <textarea defaultValue={system.biography} onBlur={(e) => updateBiography(e.target.value)} />
      </label>

      <div className={styles.chatRow}>
        <input
          type="text"
          placeholder={localize("falloutpnp.Sheet.ChatPlaceholder")}
          value={chatMessage}
          onChange={(e) => setChatMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
        />
        <button type="button" onClick={sendChatMessage}>
          {localize("falloutpnp.Sheet.SendToChat")}
        </button>
      </div>
    </div>
  );
}
