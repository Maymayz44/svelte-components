<script lang="ts">
  import clickOutside from "$lib/events/click_outside";
  import jQuery from "jquery";
  import { px } from "$lib";

  type Option = {
    id: number;
    displayText: string;
    icon?: string;
  };

  export let options: Option[] = [];
  export let groups: {
    id: number;
    title?: string;
    options: Option[];
  }[] | null = null;
  export let selection: number | null = null;
  export let selectionMulti: number[] = [];
  export let empty = false;
  export let placeholder: string = '';
  export let disabled = false;
  export let width = 250;
  export let maxHeight = 150;
  export let multi = false;
  export let prefix: string | null = null;
  export let suffix: string | null = null;

  let element: HTMLElement;
  let isOptionsOpen = false;

  $: if (element) {
    if (!isOptionsOpen) {
      setTimeout(() => {
        !isOptionsOpen && jQuery(element).find('ul')
          .css('visibility', 'hidden');
      }, 100);
    } else {
      jQuery(element).find('ul')
        .css('visibility', 'visible')
        .scrollTop(0);
    }
  }

  function selectOption(optionId: number | null = null) {
    isOptionsOpen = false;

    if (optionId === null) {
      selection = null;
      selectionMulti = [];
      return;
    }

    if (multi) {
      const selectedIndex = selectionMulti.findIndex(selection => selection == optionId);

      if (selectedIndex != -1) {
        selectionMulti = selectionMulti.filter((_, index) => index != selectedIndex);
      } else {
        selectionMulti = [...selectionMulti, optionId];
      }
    } else {
      selection = optionId;
    }
  }

  function getAllOptions() {
    if (groups) {
      return groups?.map(group => group.options).reduce((a, b) => [...a, ...b]);
    } else {
      return options;
    }
  }

  function close() {
    isOptionsOpen = false
  }
</script>

<!-- {#snippet option(option: Option | null)}
  {#if option}
    <li class="option">
      <button on:click={() => selectOption(option.id)}>
        {#if option.icon}<i class="ph ph-{option.icon}"></i>{/if}
        <span>{option.displayText}</span>
      </button>
    </li>
  {:else}
    <li class="option">
      <button on:click={() => selectOption(0)}>
        <span class="placeholder">{placeholder}</span>
      </button>
    </li>
  {/if}
{/snippet} -->

<main
  use:clickOutside on:click_outside={close}
  bind:this={element}
  style:width={px(Math.max(width, 40))}
>
  <button on:mousedown={() => isOptionsOpen = !isOptionsOpen} {disabled}>
    {#if prefix}<span class="prefix">{prefix}</span>{/if}
    {#if multi}
      {@const allOptions = getAllOptions()}
      {@const selectedOptions = selectionMulti.length ? selectionMulti
        .map(selection => allOptions
          .filter(option => option.id == selection))
        .reduce((a, b) => [...a, ...b])
        : []}
      {#if selectedOptions[0]?.icon}<i class="ph ph-{selectedOptions[0]?.icon} selected-icon"></i>{/if}
      <span class:placeholder={selectedOptions.length == 0} class="selected-text">
        {selectedOptions.length > 0 ? selectedOptions[0].displayText : placeholder}
      </span>
      {#if selectedOptions.length > 1}<span class="multi-extra">{selectedOptions.length > 1 ? '+' + (selectedOptions.length - 1) : ''}</span>{/if}
    {:else}
      {@const selectedOption = getAllOptions().find(option => option.id == selection)}
      {#if selectedOption?.icon}<i class="ph ph-{selectedOption?.icon} selected-icon"></i>{/if}
      <span class:placeholder={!selectedOption} class="selected-text">
        {selectedOption ? selectedOption.displayText : placeholder}
      </span>
    {/if}
    {#if suffix}<span class="suffix">{suffix}</span>{/if}
    <i class="ph ph-caret-up-down"></i>
  </button>
  <ul class:open={isOptionsOpen} tabindex="-1" style:max-height={px(Math.max(maxHeight, 35))}>
    {#if empty}
      <li class="option">
        <button on:mouseup={() => selectOption()}>
          <span class="placeholder">{placeholder}</span>
        </button>
      </li>
    {/if}
    {#if !groups}
      {#each options as option (option.id)}
        <li class="option">
          <button on:mouseup={() => selectOption(option.id)}>
            {#if option.icon}<i class="ph ph-{option.icon}"></i>{/if}
            <span>{option.displayText}</span>
              {#if multi && selectionMulti.includes(option.id)}<i class="ph ph-check"></i>{/if}
            </button>
        </li>
      {/each}
    {:else}
      {#each groups as group, i (group.id)}
        {#if i > 0 || group.title}
          {#if group.title}<li class="group-title">{group.title}</li>{/if}
          <li class="spacer"></li>
        {/if}
        {#each group.options as option (option.id)}
          <li class="option">
            <button on:mouseup={() => selectOption(option.id)}>
              {#if option.icon}<i class="ph ph-{option.icon}"></i>{/if}
              <span>{option.displayText}</span>
              {#if multi && selectionMulti.includes(option.id)}<i class="ph ph-check"></i>{/if}
            </button>
          </li>
        {/each}
      {/each}
    {/if}
  </ul>
</main>

<style lang="scss">
  @use 'sass:color';

  $foreground-color: #ffffff;
  $secondary-color: #2b2d2f;
  $border-color: color.scale($secondary-color, $lightness: 30%);
  $color-transition-duration: .125s;
  $button-height: 28px;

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
    width: 100%;
    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };
    padding: 0 8px;
    transition: 
      background-color $color-transition-duration,
      color $color-transition-duration,
      border-color $color-transition-duration,
      transform .075s;
    box-shadow: rgba(0, 0, 0, 0.5) 0 4px 6px;
    cursor: pointer;
    box-sizing: border-box;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:hover:not(:disabled), &:active:not(:disabled) {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);

      & > i:last-child {
        color: color.scale($border-color, $lightness: 45%);
      }
    }

    &:active:not(:disabled) {
      transform: translateY(1px) translateX(1px);
    }

    & > span {
      text-align: left;
      font-size: 14px;

      &.multi-extra {
        flex-shrink: 0;
      }

      &.selected-text {
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        &.placeholder {
          opacity: 0.5;
        }
      }
    }

    & > i.selected-icon {
      align-self: center;
    }

    & > i:last-child {
      font-size: 14px;
      color: color.scale($border-color, $lightness: 30%);
      transition: 
        color $color-transition-duration;
    }
    
    &:focus-visible {
      outline-color: color.scale($border-color, $lightness: 50%);
    }

    & > * {
      margin: 0 2px;
    }

    & > :first-child {
      margin-left: 0;
    }

    & > :last-child {
      margin-right: 0;
    }

    & .prefix, & .suffix {
      opacity: 0.5;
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
    width: 100%;
    box-sizing: border-box;
    transition:
      opacity 0.1s ease-in-out,
      transform 0.1s ease-in-out,
      border-color $color-transition-duration;
    opacity: 0;
    transform: translateY(-8px);
    z-index: 1000;
    visibility: hidden;
    background-color: $secondary-color;
    overflow-y: auto;
    
    -ms-overflow-style: none;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    border: {
      style: solid;
      radius: 6px;
      width: 1px;
      color: $border-color;
    };

    &:hover {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      border-color: color.scale($border-color, $lightness: 15%);
    }

    &.open {
      opacity: 1;
      transform: translateY(0);
    }

    & li {
      &.option button {
        display: flex;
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
        height: 24.8px;
        align-items: center;
        transition: 
          background-color $color-transition-duration,
          color $color-transition-duration,
          border-color $color-transition-duration,
          transform .075s;
        
        & span {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          flex: 1;

          &.placeholder {
            opacity: 0.5;
          }
        }

        &:hover, &:active {
          background-color: color.scale($secondary-color, $lightness: -15%);
          color: color.scale($foreground-color, $lightness: -15%);
        }

        &:focus-visible {
          position: relative;
          z-index: 10000;
          outline-color: color.scale($border-color, $lightness: 50%);
        }

        & i:first-child {
          margin-right: 4px;
        }

        & i:last-child {
          margin-left: 4px;
        }

        &:active {
          transform: translateY(1px) translateX(1px);
        }
      }

      &.spacer {
        margin: 2px 4px;
        height: 0.8px;
        background-color: $border-color;
        padding: 0;
        border: none;
      }

      &.group-title {
        padding-left: 8px;
        font-size: 12px;
        color: color.scale($border-color, $lightness: 30%);
        user-select: none;

        & + .spacer {
          margin: 0 4px 2px 4px;
        }
      }
    }
  }
</style>