import { Tooltip, ToolbarButton, ToolbarGroup } from "@wordpress/components";
import "./themeSwitcher.scss";

const ThemeSwitcher = ({ themes, value, onChange }) => {
  // Rendered inside the block toolbar, so this has to be a ToolbarGroup to pick up
  // the toolbar's own metrics (48px min-height, side padding, separator border). A
  // plain <div> is skipped by the toolbar's `> .components-toolbar-group` rules.
  return (
    <ToolbarGroup className="bpivb-theme-picker">
      {themes.map((theme) => (
        <Tooltip key={theme.value} text={theme.tooltip}>
          <ToolbarButton
            className={`bpivb-theme-picker-btn ${value === theme.value ? "bpivb-active" : ""}`}
            onClick={() => onChange(theme.value)}
          >
            <span>{theme.label}</span>
          </ToolbarButton>
        </Tooltip>
      ))}
    </ToolbarGroup>
  );
};

export default ThemeSwitcher;
