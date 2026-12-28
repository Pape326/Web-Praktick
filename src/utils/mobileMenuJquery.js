/*jslint browser*/
import jQuery from "jquery";

const NS = ".mobileMenu";
const setOpen = ($el, open) => $el.toggleClass("is-open", open).attr(
    "aria-expanded",
    String(open)
);

function resetSubmenus($panel) {
    "use strict";
    $panel.find(".mobile-nav__submenu").stop(true, true).slideUp(180);
    $panel.find(".mobile-nav__subtoggle")
        .removeClass("is-expanded")
        .attr("aria-expanded", "false");
}

function closePanel($panel, $toggle) {
    "use strict";
    if (!$panel.hasClass("is-open")) {
        return;
    }
    $panel.removeClass("is-open");
    setOpen($toggle, false);
    $panel.stop(true, true).slideUp(220, () => resetSubmenus($panel));
}

export function initMobileMenu(rootElement, jqueryLib) {
    "use strict";
    const $ = jqueryLib || jQuery;
    if (!rootElement || !$) {
        return () => undefined;
    }
    const $root = $(rootElement);
    const $toggle = $root.find("[data-mobile-menu-toggle]");
    const $panel = $root.find("[data-mobile-menu-panel]");
    const $win = $(window);
    if ($toggle.length === 0 || $panel.length === 0) {
        return () => undefined;
    }

    $panel.hide().find(".mobile-nav__submenu").hide();
    $toggle.on("click" + NS, function onToggle() {
        const open = !$panel.hasClass("is-open");
        $panel.toggleClass("is-open", open);
        setOpen($toggle, open);
        $panel.stop(true, true).slideToggle(260, () => (
            open
            ? undefined
            : resetSubmenus($panel)
        ));
    });
    $panel.on("click" + NS, ".mobile-nav__subtoggle", function onSub(ev) {
        const $btn = $(ev.currentTarget);
        const $sub = $btn.next(".mobile-nav__submenu");
        const expand = !$btn.hasClass("is-expanded");
        $panel.find(".mobile-nav__submenu").not($sub).stop(true, true).slideUp(
            180
        );
        $panel.find(".mobile-nav__subtoggle").not($btn).removeClass(
            "is-expanded"
        ).attr("aria-expanded", "false");
        $btn.toggleClass("is-expanded", expand).attr(
            "aria-expanded",
            String(expand)
        );
        $sub.stop(true, true).slideToggle(220);
    });
    $panel.on("click" + NS, "a", () => closePanel($panel, $toggle));
    $root.on("keydown" + NS, function onKey(ev) {
        if (ev.key === "Escape" && $panel.hasClass("is-open")) {
            closePanel($panel, $toggle);
            $toggle.trigger("focus");
        }
    });
    $win.on("resize" + NS, function onResize() {
        if ($win.width() >= 992) {
            closePanel($panel, $toggle);
            $panel.hide();
        }
    });
    return () => {
        $toggle.off(NS);
        $panel.off(NS).stop(true, true);
        $root.off(NS);
        $win.off(NS);
    };
}

export default initMobileMenu;
