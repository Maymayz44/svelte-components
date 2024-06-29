<script lang="ts">
  import Button from "../components/button.svelte";
  import Toggle from "../components/toggle.svelte";
  import Textbox from "../components/textbox.svelte";
  import Selectbox from "../components/selectbox.svelte";
</script>

<style lang="scss">
  main {
    display: flex;
    flex-direction: column;
    width: 500px;
  }

  #button-group {
    display: flex;
    width: 275px;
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
    <Toggle style="toggle"/>
  </div>
  <div class="checkbox">
    <span>This is a text input</span>
    <Textbox/>
  </div>
  <div class="checkbox">
    <span>Select a value</span>
    <Selectbox/>
  </div>
  <div id="button-group">
    <Button text="Save" color="primary" icon="fa-floppy-disk"></Button>
    <Button text="Close" color="secondary" icon=""/>
    <Button text="Delete" color="secondary" icon=""/>
  </div>
  <!-- <Button text="Save" type="green" icon="fa-floppy-disk"/>
  <Button text="Close" type="yellow" icon="fa-x"/>
  <Button text="Delete" type="red" icon="fa-trash-can"/> -->
</main>