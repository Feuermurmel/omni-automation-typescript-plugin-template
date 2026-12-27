// A plugin is required to set this variable to a PlugIn.Action instance
// when the module is loaded. See `build.mjs`.
PLUGIN_ACTION = new PlugIn.Action((selection, sender) => {
  // action code
  new Alert("GREETING", "Hello World!").show();
});

PLUGIN_ACTION.validate = (selection, sender) => {
  // validation code
  return true;
};
