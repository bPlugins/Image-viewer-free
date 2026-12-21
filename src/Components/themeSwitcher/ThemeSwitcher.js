import { Dashicon, Popover, Tooltip, ToolbarButton, ToolbarGroup } from "@wordpress/components";
import { useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import "./themeSwitcher.scss";
const ThemeSwitcher = ({
  themes = [],
  isTooltip = false,
  visibleCount = 5,
  value = "default",
  buttonLabel = __("More Themes", "image-viewer"),
  onChange = () => {},
}) => {
  const [open, setOpen] = useState(false);
  const visibleThemes = themes?.slice(0, visibleCount);
  const existingThemes = themes?.slice(visibleCount);

  const handleSelect = (themeValue) => {
    onChange(themeValue);
  };
  const ThemeButton = ({ theme }) => {
    const isActive = value === theme?.value;

    return (
      <Tooltip text={isTooltip ? theme?.tooltip : null}>
        <ToolbarButton
          className={`bpivb-theme-picker-btn ${isActive ? "bpivb-active" : ""}`}
          onClick={() => handleSelect(theme?.value)}
        >
          <span>{theme?.label}</span>
        </ToolbarButton>
      </Tooltip>
    );
  };

  // Rendered inside the block toolbar, so this has to be a ToolbarGroup to pick up
  // the toolbar's own metrics (48px min-height, side padding, separator border). A
  // plain <div> is skipped by the toolbar's `> .components-toolbar-group` rules.
  return (
    <ToolbarGroup className="bpivb-theme-picker">
      {visibleThemes?.length > 0 &&
        visibleThemes?.map((theme) => (
          <ThemeButton key={theme?.value} theme={theme} />
        ))}

      {existingThemes?.length > 0 && (
        <>
          <ToolbarButton
            icon={<Dashicon icon="admin-appearance" />}
            className="bpivb-theme-trigger"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            style={{ marginLeft: "1em" }}
          >
            {buttonLabel}
          </ToolbarButton>

          {open && (
            <Popover
              position="bottom left"
              className="bpivb-theme-picker_popover"
              onClose={() => setOpen(false)}
              onFocusOutside={() => setOpen(false)}
              focusOnMount={false}
            >
              <div className="bpivb-theme-picker_popover-grid">
                {existingThemes?.map((theme) => {
                  const isActive = value === theme?.value;

                  return (
                    <div
                      key={theme?.value}
                      className={`bpivb-theme-card ${isActive ? "bpivb-active" : ""}`}
                      onClick={() => {
                        handleSelect(theme?.value);
                        setOpen(false);
                      }}
                    >
                      <div className="bpivb-theme-preview">
                        <span className="bpivb-theme-bar" />
                        <span className="bpivb-theme-bar bpivb-theme-bar-small" />
                      </div>

                      <span className="bpivb-theme-name">{theme?.label}</span>
                    </div>
                  );
                })}
              </div>
            </Popover>
          )}
        </>
      )}
    </ToolbarGroup>
  );
};

export default ThemeSwitcher;
