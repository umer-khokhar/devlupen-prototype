import { TOPIC_ICONS } from "./module-icons";
import type { ModuleSchematicProps } from "./modules.types";

export function ModuleSchematic({ icons }: ModuleSchematicProps) {
  return (
    <div className="curriculum-schematic" aria-hidden="true">
      {icons.map((icon) => {
        const Icon = TOPIC_ICONS[icon];

        return (
          <span className="curriculum-schematic-node" key={icon}>
            <Icon size={18} strokeWidth={1.5} />
          </span>
        );
      })}
    </div>
  );
}