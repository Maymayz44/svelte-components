<script lang="ts">
  type Option = {
    id: number;
    displayText: string;
    icon?: string;
  };

  type Selection = {
    optionId?: number;
    groupId?: number;
  };

  export let options: Option[] = [];
  export let groups: {
    id: number;
    title?: string;
    options: Option[];
  }[] | null = null;
  export let selection: Selection = {};
  export let selectionMulti: Selection[] = [];
  export let empty = false;
  export let placeholder: string = '';
  export let disabled = false;
  export let width = 250;
  export let multi = false;

  import clickOutside from "$lib/click_outside";
  import jQuery from "jquery";
  import { px } from "$lib";

  let element: HTMLElement;
  let isOptionsOpen = false;

  function setOptionsOpen(value: boolean) {
    isOptionsOpen = value;

    if (!isOptionsOpen) {
      setTimeout(() => {
        !isOptionsOpen && jQuery(element).find('ul')
          .css('visibility', 'hidden');
      }, 100);
    } else {
      jQuery(element).find('ul')
        .css('visibility', 'visible');
    }
  }

  function selectOption(optionId: number, groupId?: number) {
    if (multi) {
      const selectedIndex = selectionMulti
        .findIndex(selection =>
          selection.optionId == optionId
          && ((!groupId) || selection.groupId == groupId));

      if (selectedIndex) {
        selectionMulti = selectionMulti.filter((x, index) => index != selectedIndex);
      } else {
        const currSelect: Selection = {};
        currSelect.optionId = optionId;
        groupId && (currSelect.groupId = groupId);
      
        selectionMulti = [...selectionMulti, currSelect];
      }
    } else {
      const selectionObject = selection as Selection;

      selectionObject.optionId = optionId;
      groupId && (selectionObject.groupId = groupId);

      selection = selection;
    }

    setOptionsOpen(false);
  }
</script>

<main
  use:clickOutside on:click_outside={() => setOptionsOpen(false)}
  bind:this={element}
  style:width={px(Math.max(width, 40))}
>
  <button on:click={() => setOptionsOpen(!isOptionsOpen)} {disabled}>
    {#if groups}
      {@const selectedOption = groups.find(group => group.id == selection.groupId)
        ?.options.find(option => option.id == selection.optionId)}
      {#if selectedOption?.icon}<i class="ph ph-{selectedOption?.icon}"></i>{/if}
      <span class:placeholder={!selectedOption}>{selectedOption ? selectedOption.displayText : placeholder}</span>
    {:else}
      {@const selectedOption = options.find(option => option.id == selection.optionId)}
      <span class:placeholder={!selectedOption}>{selectedOption ? selectedOption.displayText : placeholder}</span>
    {/if}
    <i class="ph ph-caret-up-down"></i>
  </button>
  <ul class:open={isOptionsOpen}>
    {#if empty}
      <li class="option">
        <button on:click={() => selectOption(0)}>
          <span class="placeholder">{placeholder}</span>
        </button>
      </li>
    {/if}
    {#if !groups}
      {#each options as option (option.id)}
        <li class="option">
          <button on:click={() => selectOption(option.id)}>
            {#if option.icon}
              <i class="ph ph-{option.icon}"></i>
            {/if}
            <span>{option.displayText}</span>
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
            <button on:click={() => selectOption(option.id, group.id)}>
              {#if option.icon}<i class="ph ph-{option.icon}"></i>{/if}
              <span>{option.displayText}</span>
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

    &[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:hover:not([disabled]), &:active:not([disabled]) {
      $border-color: color.scale($secondary-color, $lightness: 30%);
      background-color: color.scale($secondary-color, $lightness: -15%);
      color: color.scale($foreground-color, $lightness: -15%);
      border-color: color.scale($border-color, $lightness: 15%);

      & i:last-child {
        color: color.scale($border-color, $lightness: 45%);
      }
    }

    &:active:not([disabled]) {
      transform: translateY(1px) translateX(1px);
    }

    & span {
      flex: 1;
      text-align: left;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;

      &.placeholder {
        opacity: 0.5;
      }
    }

    & i:last-child {
      font-size: 14px;
      color: color.scale($border-color, $lightness: 30%);
      transition: 
        color $color-transition-duration;
    }

    & i:not(:last-child) {
      padding-right: 4px;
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
    max-height: 150px;
    overflow-y: auto;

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
      transition: 
        background-color $color-transition-duration,
        color $color-transition-duration,
        border-color $color-transition-duration,
        transform .075s;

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

        & span {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;

          &.placeholder {
            opacity: 0.5;
          }
        }

        &:hover {
          background-color: color.scale($secondary-color, $lightness: -15%);
          color: color.scale($foreground-color, $lightness: -15%);
        }

        &:focus-visible {
          position: relative;
          z-index: 10000;
          outline-color: color.scale($border-color, $lightness: 50%);
        }

        & i {
          padding-right: 4px;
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