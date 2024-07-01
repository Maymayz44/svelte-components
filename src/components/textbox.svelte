<script lang="ts">

</script>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;
  $width: 250px;
  $border-width: 1px;
  $padding-x: 8px;

  input {
    background-color: $secondary-color;
    color: $foreground-color;
    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: 1px solid #0000;
    height: 28px;
    width: $width;
    box-sizing: border-box;
    padding: 0 8px;
    border: {
      style: solid;
      radius: 6px;
      width: $border-width;
      color: $border-color;
    };
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;

    &:focus-visible {
      outline-color: color.scale($border-color, $lightness: 50%);
    }

    &:hover, &:active {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);
    }

    &:active {
      transform: translateY(1px) translateX(1px);
    }

    &::placeholder {
      appearance: none;
      opacity: 0.5;
    }
  }
</style>

<input type="text" placeholder="This is a text box"/>