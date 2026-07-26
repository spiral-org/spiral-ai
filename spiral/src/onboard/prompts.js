const {
  intro, outro, cancel, isCancel,
  text, password, confirm, select, selectKey,
  multiselect, group, spinner, log, note
} = require('@clack/prompts');

function checkCancel(value) {
  if (isCancel(value)) {
    cancel('Operation cancelled.');
    process.exit(0);
  }
  return value;
}

module.exports = {
  intro, outro, cancel, isCancel,
  text, password, confirm, select, selectKey,
  multiselect, group, spinner, log, note,
  checkCancel
};
