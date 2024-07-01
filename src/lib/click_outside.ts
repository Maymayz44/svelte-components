import jQuery from "jquery";

export default function clickOutside(node: HTMLElement) {
  jQuery(document).on('click', (event) => {
    if (node && jQuery(event.target).closest(node).length == 0 && !event.isDefaultPrevented()) {
      // jQuery(node).trigger('click_outside');
      node.dispatchEvent(new CustomEvent('click_outside'))
    }
  });

  return {
    destroy() {
      jQuery(document).off('click');
    }
  }
}