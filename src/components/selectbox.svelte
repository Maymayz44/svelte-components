<script lang="ts">
  type OptionList = {
    id: number;
    displayText: string;
    icon?: string;
  }[];

  type OptionGroupList = {
    id: number;
    title?: string;
    options: OptionList;
  }[];

  type Selection = {
    optionId?: number;
    groupId?: number;
    displayText?: string;
    icon?: string;
  }

  export let options: OptionList = [];
  //  [
  //   {
  //     id: 1,
  //     displayText: 'Rotate clockwise',
  //     icon: 'arrow-rotate-right',
  //   },
  //   {
  //     id: 2,
  //     displayText: 'Rotate counter-clockwise',
  //     icon: 'arrow-rotate-left',
  //   },
  //   {
  //     id: 3,
  //     displayText: 'Cherry',
  //     icon: 'fa-apple-whole',
  //   },
  // ];
  export let groups: OptionGroupList = [];
  export let selection: Selection = {};
  export let empty = false;
  export let placeholder: string = '';

  import clickOutside from "$lib/click_outside";
  import jQuery from "jquery";

  let isOptionsOpen = false;
  let list: HTMLElement;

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

  function selectOption(optionId: number, groupId?: number) {
    selection.optionId = optionId;
    groupId && (selection.groupId = groupId);
    selection = selection;

    setOptionsOpen(false);
  }
</script>

<main use:clickOutside on:click_outside={() => setOptionsOpen(false)}>
  <button on:click={() => setOptionsOpen(!isOptionsOpen)}>
    {#if groups}
      {@const option = groups.find(group => group.id == selection.groupId)
        ?.options.find(option => option.id == selection.optionId)}
      {#if option?.icon}
        <i class="ph ph-{option?.icon}"/>
      {/if}
      <span class="{!option ? 'placeholder' : ''}">{option ? option.displayText : placeholder}</span>
    {:else}
      <span>{options.find(option => option.id == selection.optionId)?.displayText ?? ''}</span>
    {/if}
    <!-- <i class="fa-solid fa-chevron-down"/> -->
    <i class="ph ph-caret-up-down"></i>
  </button>
  <ul class="{isOptionsOpen ? 'open' : ''}" bind:this={list}>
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
              <i class="ph ph-{option.icon}"/>
            {/if}
            <span>{option.displayText}</span>
          </button>
        </li>
      {/each}
    {:else}
      {#each groups as group, i (group.id)}
        {#if i > 0 || group.title}
          {#if group.title}
            <li class="group-title">{group.title}</li>
          {/if}
          <li class="spacer"></li>
        {/if}
        {#each group.options as option (option.id)}
          <li class="option">
            <button on:click={() => selectOption(option.id, group.id)}>
              {#if option.icon}
                <i class="ph ph-{option.icon}"/>
              {/if}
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
    padding: 0 8px;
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

      & i:last-child {
        color: color.scale($border-color, $lightness: 45%);
      }
    }

    &:active {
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
    width: $button-width;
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