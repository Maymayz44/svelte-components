<script lang="ts">
  import Button from "../components/button.svelte";
  import Toggle from "../components/toggle.svelte";
  import Textbox from "../components/textbox.svelte";
  import Selectbox from "../components/selectbox.svelte";
  import Radiobutton from "../components/radiobutton.svelte";
  import { writable } from "svelte/store";

  const selectOptions1 = [
    {
      id: 1,
      title: "Movement",
      options: [
        {
          id: 3,
          displayText: 'Move right very long description hehehaha',
          icon: 'arrow-right',
        },
        {
          id: 4,
          displayText: 'Move left',
          icon: 'arrow-left',
        },
        {
          id: 5,
          displayText: 'Move up',
          icon: 'arrow-up',
        },
        {
          id: 6,
          displayText: 'Move down',
          icon: 'arrow-down',
        },
      ]
    },
    {
      id: 2,
      title: 'Rotation',
      options: [
        {
          id: 1,
          displayText: 'Rotate clockwise',
          icon: 'arrow-clockwise',
        },
        {
          id: 2,
          displayText: 'Rotate counter-clockwise',
          icon: 'arrow-counter-clockwise',
        },
      ]
    },
  ];

  let selectedId = writable(1);
  let selectedFruit = writable(null);
</script>

<style lang="scss">
  main {
    display: flex;
    flex-direction: column;
    width: 500px;
  }

  #button-group {
    display: flex;
    width: 325px;
    justify-content: space-evenly;
    align-self: flex-end;
    margin-top: 20px;
  }

  .checkbox {
    display: flex;
    flex-direction: row;
    margin: 5px 0;

    & :first-child {
      flex: 1;
    }
  }

  .radio {
    display: flex;
    justify-content: space-between;
    margin-top: 5px;

    & > div > div {
      display: flex;
      justify-content: space-between;
      width: 250px;
      margin: 5px 0;
    }
  }
</style>

<main>
  <div class="checkbox">
    <span>This is a checkbox</span>
    <Toggle style="checkbox"/>
  </div>
  <div class="checkbox">
    <span>This is a different checkbox</span>
    <Toggle style="toggle" toggled disabled/>
  </div>
  <div class="checkbox">
    <span>Description</span>
    <Textbox
      value="So this is the description that can be typed in this text box so you can have long descriptions to write and stuff like it's pretty cool to do this"
      placeholder="Type..."
      multiline
      height={50}
      resize="vertical"
    />
  </div>
  <div class="checkbox">
    <span>Salary</span>
    <Textbox value="1200" placeholder="Type..." prefix="$" suffix="/h"/>
  </div>
  <div class="checkbox">
    <span>Quantity</span>
    <Textbox value="0" number/>
  </div>
  <div class="checkbox">
    <span>Operation</span>
    <Selectbox placeholder="Select..." groups={selectOptions1} empty multi/>
  </div>
  <div class="checkbox">
    <span>Interval</span>
    <Selectbox
      placeholder="x"
      options={[{ id: 1, displayText: "15" }, { id: 2, displayText: "30" }, { id: 3, displayText: "60" }]}
      suffix="minutes"
      prefix="Every"
    />
  </div>
  <div class="radio">
    <span>Select one</span>
    <div>
      <div>
        <span>For each item</span>
        <Radiobutton bind:selectedId id={1} disabled/>
      </div>
      <div>
        <span>For each group</span>
        <Radiobutton bind:selectedId id={2} on:change={(event) => console.log('option no: ' + event.detail)}/>
      </div>
      <div>
        <span>For every dollar</span>
        <Radiobutton bind:selectedId id={3}/>
      </div>
      <div>
        <span>For every dollar</span>
        <Radiobutton bind:selectedId={selectedFruit} id={1}/>
      </div>
      <div>
        <span>For every dollar</span>
        <Radiobutton bind:selectedId={selectedFruit} id={2}/>
      </div>
    </div>
  </div>
  <div id="button-group">
    <Button text="Save" color="primary" icon="floppy-disk-back" on:click={() => console.log('save')}/>
    <Button text="Close" color="secondary" icon="x" disabled/>
    <Button text="Delete" color="secondary" icon="trash"/>
  </div>
  <!-- <Button text="Save" type="green" icon="fa-floppy-disk"/>
  <Button text="Close" type="yellow" icon="fa-x"/>
  <Button text="Delete" type="red" icon="fa-trash-can"/> -->
</main>