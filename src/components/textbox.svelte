<script lang="ts">
  export let value = '';
  export let placeholder = '';
  export let disabled = false;
  export let width: number | null = null;
  export let multiline = false;
  export let height: number | null = null;
  export let resize: 'none' | 'both' | 'vertical' | 'horizontal' = 'none';
  export let prefix: string | null = null;
  export let suffix: string | null = null;
</script>

<main
  class:prefix
  class:suffix
  style:width={Math.max(width ?? 250, 50) + 'px'}
>
  {#if multiline}
    <textarea
      class:resize-none={resize == 'none'}
      style:resize
      style:height={Math.max(height ?? 28, 28) + 'px'}
      {placeholder}
      {disabled}
    >{value}</textarea>
  {:else}
    {#if prefix}<div><span>{prefix}</span></div>{/if}
    <input type="text" bind:value {placeholder} {disabled}/>
    {#if suffix}<div><span>{suffix}</span></div>{/if}
  {/if}
</main>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;
  $padding-x: 8px;

  main {
    display: flex;
    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: 1px solid #0000;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    border-radius: 6px;

    &:has(textarea) {
      border-radius: 6px 6px 0 6px;
    }

    &:has(input:active:not(:disabled), textarea:active:not(:disabled)) {
      transition: 
        background-color $color-transition-duration,
        color $color-transition-duration,
        border-color $color-transition-duration,
        transform .075s;
      transform: translateY(1px) translateX(1px);
    }

    &:has(input:focus-visible) {
      outline-color: color.scale($border-color, $lightness: 50%);
    }

    &:has(input:disabled, textarea:disabled) {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &.prefix {
      & input {
        border: {
          radius: 0 6px 6px 0;
          width: 1px 1px 1px 0;
        };
        padding: 0 $padding-x 0 calc($padding-x / 2);
      }

      & div:first-child {
        border: {
          radius: 6px 0 0 6px;
          width: 1px 0 1px 1px;
        };
        padding: 0 calc($padding-x / 2) 0 $padding-x;
      }
    }

    &.suffix {
      & input {
        border: {
          radius: 6px 0 0 6px;
          width: 1px 0 1px 1px;
        };
        padding: 0 calc($padding-x / 2) 0 $padding-x;
      }

      & div:last-child {
        border: {
          radius: 0 6px 6px 0;
          width: 1px 1px 1px 0;
        };
        padding: 0 $padding-x 0 calc($padding-x / 2);
      }
    }

    &.prefix.suffix {
      & input {
        border: {
          radius: 0;
          width: 1px 0 1px 0;
        };
      }
    }
  }

  input, textarea {
    background-color: $secondary-color;
    color: $foreground-color;
    height: 28px;
    outline: 1px solid #0000;
    box-sizing: border-box;
    padding: 0 8px;
    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    flex: 1;
    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    width: 0;

    &:disabled {
      cursor: not-allowed;
    }

    &:hover:not(:disabled), &:active:not(:disabled) {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);

      & ~ div, div:has(~ &) {
        $border-color: color.scale($secondary-color, $lightness: 30%);
        background-color: color.scale($secondary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }
    }

    &::placeholder {
      appearance: none;
      opacity: 0.5;
    }
  }

  textarea {
    padding: 5px 8px;

    &:not(.resize-none) {
      border-radius: 6px 6px 0 6px;
    }

    &:focus {
      outline-color: color.scale($border-color, $lightness: 50%);
    }
  }

  div {
    display: flex;
    align-items: center;
    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    }
    background-color: $secondary-color;
    padding: 0 $padding-x;
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    flex-shrink: 0;
  }
</style>