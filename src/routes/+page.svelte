<script lang="ts">
  import Button from "../components/button.svelte";
  import Toggle from "../components/toggle.svelte";
  import Textbox from "../components/textbox.svelte";
</script>

<Button text="Save" color="primary" icon="fa-floppy-disk" on:click={() => {console.log("test");}}/>
<Button text="Close" color="secondary" icon=""/>
<Button text="Delete" color="secondary" icon=""/>
<!-- <Button text="Save" type="green" icon="fa-floppy-disk"/>
<Button text="Close" type="yellow" icon="fa-x"/>
<Button text="Delete" type="red" icon="fa-trash-can"/> -->
<Toggle style="checkbox"/>
<Toggle style="toggle"/>
<Textbox/>