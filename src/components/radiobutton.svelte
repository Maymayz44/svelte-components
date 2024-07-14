<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import type { Writable } from "svelte/store";

  export let selectedId: Writable<number | null>;
  export let id: number;
  export let disabled: boolean = false;

  const dispatch = createEventDispatcher();
  let selected = false;

  function onClick(event: Event) {
    selectedId.set(id);
  }
  
  onMount(() => {
    selectedId.subscribe((value) => {
      selected && dispatch('change', false);
      selected = value == id;
      selected && dispatch('change', true);
    })
  });
</script>

<button class:selected on:click={onClick} {disabled}>
  <div class="pill"></div>
</button>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $primary-color: #400075;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;
  $button-height: 28px;
  
  button {
    appearance: none;
    width: 13px;
    height: 13px;
    border-radius: 100%;
    margin: 0;
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    cursor: pointer;
    box-sizing: border-box;
    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };
    outline: 1px solid #0000;
    background-color: $secondary-color;
    color: $foreground-color;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover:not(:disabled), &:active:not(:disabled) {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);
      
      & .pill {
        background-color: color.scale($foreground-color, $lightness: -15%);
      }
    }
    
    &:checked {
      background-color: blue;
    }

    &:active:not(:disabled) {
      transform: translateY(1px) translateX(1px);
    }

    &:focus-visible {
      outline-color: color.scale($border-color, $lightness: 50%);
    }

    &.selected {
      background-color: $primary-color;
      border-color: color.scale($primary-color, $lightness: 30%);

      &:hover:not(:disabled), &:active:not(:disabled) {
        $border-color: color.scale($primary-color, $lightness: 30%);
        background-color: color.scale($primary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      
        & .pill {
          background-color: color.scale($foreground-color, $lightness: -15%);
        }
      }

      & > div.pill {
        opacity: 100;
      }
    }

    div.pill {
      transition:
        opacity $color-transition-duration,
        background-color $color-transition-duration;
      background-color: #fff;
      width: 5px;
      aspect-ratio: 1/1;
      border-radius:  50%;
      opacity: 0;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
</style>