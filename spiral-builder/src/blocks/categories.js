export const toolbox = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Commands',
      colour: '210',
      contents: [
        { kind: 'block', type: 'spiral_slash_command' },
        { kind: 'block', type: 'spiral_command' }
      ]
    },
    {
      kind: 'category',
      name: 'Responses',
      colour: '120',
      contents: [
        { kind: 'block', type: 'spiral_reply' },
        { kind: 'block', type: 'spiral_embed' },
        { kind: 'block', type: 'spiral_field' },
        { kind: 'block', type: 'spiral_response_pool' }
      ]
    },
    {
      kind: 'category',
      name: 'Components',
      colour: '170',
      contents: [
        { kind: 'block', type: 'spiral_button' },
        { kind: 'block', type: 'spiral_select' },
        { kind: 'block', type: 'spiral_option' }
      ]
    },
    {
      kind: 'category',
      name: 'Logic',
      colour: '30',
      contents: [
        { kind: 'block', type: 'spiral_if' },
        { kind: 'block', type: 'spiral_if_else' }
      ]
    },
    {
      kind: 'category',
      name: 'Loops',
      colour: '60',
      contents: [
        { kind: 'block', type: 'spiral_for_range' },
        { kind: 'block', type: 'spiral_for_list' },
        { kind: 'block', type: 'spiral_while' }
      ]
    },
    {
      kind: 'category',
      name: 'Database',
      colour: '0',
      contents: [
        { kind: 'block', type: 'spiral_db_get' },
        { kind: 'block', type: 'spiral_db_set' },
        { kind: 'block', type: 'spiral_db_add' },
        { kind: 'block', type: 'spiral_db_sub' }
      ]
    },
    {
      kind: 'category',
      name: 'Events',
      colour: '240',
      contents: [
        { kind: 'block', type: 'spiral_on_hook' }
      ]
    },
    {
      kind: 'category',
      name: 'Settings',
      colour: '180',
      contents: [
        { kind: 'block', type: 'spiral_cooldown' },
        { kind: 'block', type: 'spiral_requires_permission' },
        { kind: 'block', type: 'spiral_hidden' }
      ]
    }
  ]
}
