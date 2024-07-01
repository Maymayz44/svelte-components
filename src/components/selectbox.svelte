<script lang="ts">
  type OptionList = {
    id: number;
    displayText: string;
    icon?: string;
  }[];

  type OptionGroupList = {
    id: number;
    options: OptionList;
  }[]

  export let options: OptionList = [
    {
      id: 1,
      displayText: 'Banana'
    },
    {
      id: 2,
      displayText: 'Apple'
    },
    {
      id: 3,
      displayText: 'Cherry'
    },
  ];
  export let selectedOption = 3;

  import clickOutside from "$lib/click_outside";
  import jQuery from "jquery";

  let isOptionsOpen = false;
  let list: HTMLElement;

  console.log(options);

  function setOptionsOpen(value: boolean) {
    isOptionsOpen = value;

    if (!isOptionsOpen) {
      setTimeout(() => {
        !isOptionsOpen && jQuery(list).css('visibility', 'hidden');
      }, 100);
    } else {
      jQuery(list).css('visibility', 'visible');
    }
  }

  function selectOption(id: number) {
    selectedOption = id;

    setOptionsOpen(false);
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

  main > button {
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
      text-align: left;
      padding: 0 8px;
      font-size: 14px;
    }

    & i {
      padding: 0 10px;
      font-size: 12px;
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
    padding: 4px;

    font-weight: 400;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: 1px solid #0000;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    top: $button-height;
    width: $button-width;
    box-sizing: border-box;
    transition: opacity 0.1s ease-in-out, transform 0.1s ease-in-out;
    opacity: 0;
    transform: translateY(-8px);
    z-index: 1000;
    visibility: hidden;
    background-color: $secondary-color;

    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };

    &.open {
      opacity: 1;
      transform: translateY(0);
    }

    & li {
      transition: 
        background-color $color-transition-duration,
        color $color-transition-duration,
        border-color $color-transition-duration,
        transform .075s;

      &#option button {
        padding: 4px;
        color: $foreground-color;
        box-sizing: border-box;
        border-radius: 4px;
        background-color: $secondary-color;
        border: none;
        width: 100%;
        cursor: pointer;
        font-weight: 400;
        font-size: 14px;
        font-family: 'Inter', sans-serif;
        text-align: left;
        outline: 1px solid #0000;

        &:hover {
          $border-color: color.scale($secondary-color, $lightness: 30%);
          background-color: color.scale($secondary-color, $lightness: -15%);
          color: color.scale($foreground-color, $lightness: -15%);
          // border-color: color.scale($border-color, $lightness: 15%);
        }

        &:focus-visible {
          position: relative;
          z-index: 10000;
          outline-color: color.scale($border-color, $lightness: 50%);
        }
      }

      &#spacer {
        margin: 2px 4px;
        height: 1px;
        background-color: $border-color;
        padding: 0;
      }

      &:active {
        transform: translateY(1px) translateX(1px);
      }
    }
  }
</style>

<main use:clickOutside on:click_outside={() => setOptionsOpen(false)}>
  <button on:click={() => setOptionsOpen(!isOptionsOpen)}>
    <span>{options.find(option => option.id == selectedOption)?.displayText}</span>
    <i class="fa-solid fa-chevron-down"/>
  </button>
  <ul class="{isOptionsOpen ? 'open' : null}" bind:this={list}>
    {#each options as option (option.id)}
      <li id="option">
        <button on:click={() => selectOption(option.id)}>
          {option.displayText}
        </button>
      </li>
      {#if option.id == 2}
        <li id="spacer"></li>
      {/if}
    {/each}
  </ul>
</main>