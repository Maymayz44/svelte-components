<script lang="ts">
  export let enabled = false;
  export let style: "checkbox" | "toggle";
</script>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $disabled-color: #2b2d2f;
  $enabled-color: #400075;
  $color-transition-duration: .125s;
  $base-transition:
    background-color $color-transition-duration,
    color $color-transition-duration,
    border-color $color-transition-duration,
    scale .075s;

  button {
    cursor: pointer;
    user-select: none;
    background-color: $disabled-color;
    color: $foreground-color;
    border: {
      style: solid;
      color: color.scale($disabled-color, $lightness: 30%);
      width: 1px;
    };
    transition: $base-transition;
    outline: none;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;

    &:hover, &:active {
      $border-color: color.scale($disabled-color, $lightness: 30%);
      background-color: color.scale($disabled-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);
      
      & .pill {
        background-color: color.scale($foreground-color, $lightness: -15%);
      }
    }
    
    &.enabled {
      $border-color: color.scale($enabled-color, $lightness: 30%);

      background-color: $enabled-color;
      border-color: $border-color;

      &:hover, &:active {
        background-color: color.scale($enabled-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }
    }
  }

  .checkbox {
    border-radius: 4px;
    font-size: 10px;
    font-weight: 800;
    height: 20px;
    aspect-ratio: 1/1;

    &:active {
      scale: 0.94;
    }

    & i {
      opacity: 0;
      transition: opacity 0.1s;
    }

    &.enabled i {
      opacity: 1;
    }
  }

  .toggle {
    $width: 35px;
    $pill-width: 14px;
    $padding-x: 4px;
    width: $width;
    height: $pill-width + ($padding-x * 2);
    border-radius: $width / 2;
    padding: 0 $padding-x;

    & .pill {
      background-color: $foreground-color;
      width: $pill-width;
      aspect-ratio: 1/1;
      border-radius: 50%;
      transition: $base-transition, transform 0.1s ease-in-out;
    }
    
    &.enabled {
      & .pill {
        transform: translateX(11px);
      }
    }

    &:active {
      scale: 0.96;
    }
  }
</style>

<button class="{style} {enabled ? 'enabled' : null}" on:click={() => enabled = !enabled}>
  {#if style == 'checkbox'}
    <i class="fa-solid fa-check"></i>
  {:else if style == 'toggle'}
    <div class="pill"></div>
  {:else}
    &nbsp;
  {/if}
</button>