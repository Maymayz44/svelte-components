<script lang="ts">

</script>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $primary-color: #400075;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;

  input {
    background-color: $secondary-color;
    color: $foreground-color;
    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: none;
    padding: 5px 10px;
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
      scale .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;

    &:focus {
      border-color: color.scale($border-color, $lightness: 50%);
    }
  }
</style>

<input type="text"/>