<script lang="ts">
  export let toggled = false;
  export let style: "checkbox" | "toggle";
  export let disabled = false;

  import { createEventDispatcher } from "svelte";
  const dispatch = createEventDispatcher();

  function handleClick(event: Event) {
    toggled = !toggled;
    dispatch('change', toggled);
  }
</script>

<button class="{style} {toggled && 'toggled'}" {disabled} on:click={handleClick}>
  {#if style == 'checkbox'}
    <i class="ph ph-check"></i>
  {:else if style == 'toggle'}
    <div class="pill"></div>
  {:else}
    &nbsp;
  {/if}
</button>

<style lang="scss">
  @use 'sass:color';
  @use 'sass:math';

  $foreground-color: #ffffff;
  $untoggled-color: #2b2d2f;
  $toggled-color: #400075;
  $color-transition-duration: .125s;
  $base-transition:
    background-color $color-transition-duration,
    color $color-transition-duration,
    border-color $color-transition-duration,
    scale .075s;

  button {
    cursor: pointer;
    user-select: none;
    background-color: $untoggled-color;
    color: $foreground-color;
    $border-color: color.scale($untoggled-color, $lightness: 30%);
    border: {
      style: solid;
      color: $border-color;
      width: 1px;
    };
    transition: $base-transition;
    outline: solid 1px #0000;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    box-sizing: border-box;

    &:active:not([disabled]) {
      transform: translateY(1px) translateX(1px);
    }

    &:focus-visible {
      outline-color: color.scale($border-color, $lightness: 50%);
    }

    &:hover:not([disabled]), &:active:not([disabled]) {
      $border-color: color.scale($untoggled-color, $lightness: 30%);
      background-color: color.scale($untoggled-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);
      
      & .pill {
        background-color: color.scale($foreground-color, $lightness: -15%);
      }
    }
    
    &.toggled {
      $border-color: color.scale($toggled-color, $lightness: 30%);

      background-color: $toggled-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($toggled-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
    }

    &[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .checkbox {
    border-radius: 4px;
    font-size: 12px;
    font-weight: 800;
    height: 20px;
    aspect-ratio: 1/1;

    & i {
      opacity: 0;
      transition: opacity 0.1s;
    }

    &.toggled i {
      opacity: 1;
    }
  }

  .toggle {
    $width: 35px;
    $pill-width: 14px;
    $padding-x: 4px;
    width: $width;
    height: $pill-width + ($padding-x * 2);
    border-radius: math.div($width, 2);
    padding: 0 $padding-x;

    & .pill {
      background-color: $foreground-color;
      width: $pill-width;
      aspect-ratio: 1/1;
      border-radius: 50%;
      transition: $base-transition, transform 0.1s ease-in-out;
    }
    
    &.toggled {
      & .pill {
        transform: translateX(11px);
      }
    }
  }
</style>