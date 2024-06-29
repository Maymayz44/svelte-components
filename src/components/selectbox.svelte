<script lang="ts">
  let isOptionsOpen = true;

  function openOptions() {

  }
</script>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;
  $button-height: 28px;
  $button-width: 250px;

  main {
    position: relative;
  }

  button {
    display: flex;
    align-items: center;
    
    background-color: $secondary-color;
    color: $foreground-color;
    font-weight: 400;
    font-family: 'Inter', sans-serif;
    outline: 1px solid #0000;
    height: $button-height;
    width: $button-width;
    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };
    padding: 0;
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    cursor: pointer;
    font-size: 12px;
    box-sizing: border-box;

    &:hover, &:active {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);
    }

    &:active {
      transform: translateY(1px) translateX(1px);
    }

    & span {
      flex: 1;
    }

    & i {
      padding: 0 10px;
    }
    
    &:focus-visible {
      outline-color: color.scale($border-color, $lightness: 50%);
    }
  }

  ul {
    position: absolute;
    appearance: none;
    list-style-type: none;
    margin: 5px 0 0 0;
    padding: 0;

    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: 1px solid #0000;
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    cursor: pointer;
    top: $button-height;
    width: $button-width;
    box-sizing: border-box;

    & li {
      padding: 5px 8px;

      background-color: $secondary-color;
      color: $foreground-color;
      border: {
        style: solid;
        radius: 6px;
        width: 0 1px;
        color: $border-color;
      };

      &:hover {
        $border-color: color.scale($secondary-color, $lightness: 30%);
        background-color: color.scale($secondary-color, $lightness: -15%);
        color: color.scale($foreground-color, $lightness: -15%);
        border-color: color.scale($border-color, $lightness: 15%);
      }
    }
  }
</style>

<main>
  <button>
    <span>
  
    </span>
    <i class="fa-solid fa-chevron-down"/>
  </button>
  {#if isOptionsOpen}
    <ul>
      <li>Option 1</li>
      <li>Option 2</li>
      <li>Option 3</li>
    </ul>
  {/if}
</main>