<script lang="ts">
  export let text = 'Button';
  export let color: 'primary' | 'secondary' | 'green' | 'red' | 'yellow' = 'primary';
  export let icon: null | string = null;
  export let disabled: boolean = false;

  import { createEventDispatcher } from "svelte";
  const dispatch = createEventDispatcher();
</script>

<button id="main" class="{color}" {disabled} on:click={() => dispatch('click')}>
  {#if icon}<i class="ph-bold ph-{icon}"></i>{/if}
  <span>{text}</span>
</button>

<style lang="scss">
  @use 'sass:color';

  button {
    $foreground-color: #ffffff;

    border: {
      style: solid;
      color: #0000;
      width: 1px;
    };
    padding: 10px 15px;
    border-radius: 7px;
    font-weight: 600;
    font-size: 16px;
    font-family: 'Inter', sans-serif;
    transition:  background-color .125s, color .125s, border-color .125s, transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    color: $foreground-color;
    outline: solid #0000 1px;
    white-space: nowrap;
    box-sizing: border-box;
    cursor: pointer;
    display: flex;
    align-items: center;

    &[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:active:not([disabled]) {
      transform: translateY(1px) translateX(1px);
    }

    & i {
      margin-right: 5px;
      font-size: 18px;
    }

    // THEMES
        
    &.primary {
      $primary-color: #400075;

      // COLOR BLOCK
      $border-color: color.scale($primary-color, $lightness: 30%);
      background-color: $primary-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
      // \COLOR BLOCK
    }

    &.secondary {
      $primary-color: #2b2d2f;

      // COLOR BLOCK
      $border-color: color.scale($primary-color, $lightness: 30%);
      background-color: $primary-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
      // \COLOR BLOCK
    }

    &.red {
      $primary-color: #750000;

      // COLOR BLOCK
      $border-color: color.scale($primary-color, $lightness: 30%);
      background-color: $primary-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
      // \COLOR BLOCK
    }

    &.green {
      $primary-color: #157500;

      // COLOR BLOCK
      $border-color: color.scale($primary-color, $lightness: 30%);
      background-color: $primary-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
      // \COLOR BLOCK
    }

    &.yellow {
      $primary-color: #756f00;

      // COLOR BLOCK
      $border-color: color.scale($primary-color, $lightness: 30%);
      background-color: $primary-color;
      border-color: $border-color;

      &:hover:not([disabled]), &:active:not([disabled]) {
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }

      &:focus-visible {
        outline-color: color.scale($border-color, $lightness: 50%);
      }
      // \COLOR BLOCK
    }
  }
</style>