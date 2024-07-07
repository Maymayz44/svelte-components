<script lang="ts">
  import Button from "../components/button.svelte";
  import Toggle from "../components/toggle.svelte";
  import Textbox from "../components/textbox.svelte";
  import Selectbox from "../components/selectbox.svelte";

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
    <span>Name</span>
    <Textbox value="1200 value" placeholder="Type..." multiline height={50}/>
  </div>
  <div class="checkbox">
    <span>Name</span>
    <Textbox value="1200 value" placeholder="Type..." prefix="$" suffix="/h" disabled/>
  </div>
  <div class="checkbox">
    <span>Operation</span>
    <Selectbox placeholder="Select..." groups={selectOptions1} empty/>
  </div>
  <div id="button-group">
    <Button text="Save" color="primary" icon="floppy-disk-back"></Button>
    <Button text="Close" color="secondary" icon="x" disabled/>
    <Button text="Delete" color="secondary" icon="trash"/>
  </div>
  <!-- <Button text="Save" type="green" icon="fa-floppy-disk"/>
  <Button text="Close" type="yellow" icon="fa-x"/>
  <Button text="Delete" type="red" icon="fa-trash-can"/> -->
</main>