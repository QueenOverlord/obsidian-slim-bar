/**
 * Languages: English and Brazilian Portuguese. Shared by the main process (tray, dialogs, errors)
 * and the window. The English text is the key, so a text without a translation shows in English.
 *   t('Taken by another app')            t('{n} words', { n: 3 })
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.I18n = factory();
})(typeof self !== 'undefined' ? self : this, () => {
  const LANGUAGES = ['en', 'pt-BR'];

  const PT = {
    // Slim bar
    'Drag to move': 'Arraste para mover',
    'Switch note': 'Trocar de nota',
    'Switch note · {path}': 'Trocar de nota · {path}',
    'Select a note': 'Escolha uma nota',
    'Quick note…': 'Nota rápida…',
    'Type + Enter to add a line ({hotkey} to expand)': 'Digite + Enter para adicionar uma linha ({hotkey} para expandir)',
    'Pin on top (Alt+Shift+P)': 'Fixar no topo (Alt+Shift+P)',
    'Expand / collapse': 'Expandir / recolher',
    'Expand / collapse ({hotkey})': 'Expandir / recolher ({hotkey})',
    'Open in Obsidian': 'Abrir no Obsidian',
    'Settings': 'Configurações',
    'More': 'Mais',
    'Hide to tray': 'Esconder na bandeja',

    // Setup: header, language, note
    'Setup': 'Configurações',
    'Pick a note, shortcuts and a theme.': 'Escolha a nota, os atalhos e o tema.',
    'Close': 'Fechar',
    'Language': 'Idioma',
    'Note': 'Nota',
    'The .md file this bar reads and writes.': 'O arquivo .md que esta barra lê e edita.',
    'Browse': 'Procurar',
    'Invalid file path': 'Caminho de arquivo inválido',
    'Favorites': 'Favoritas',
    'Sort A–Z': 'Ordenar A–Z',
    'Sort favorites A–Z by name': 'Ordenar as favoritas de A a Z pelo nome',
    'No favorites yet. Add them from the note name in the bar.': 'Nenhuma favorita ainda. Adicione pelo nome da nota na barra.',
    'File not found: {path}': 'Arquivo não encontrado: {path}',
    'Move to the top': 'Mover para o topo',
    'Move up one': 'Subir uma posição',
    'Remove from favorites (the file is kept)': 'Remover das favoritas (o arquivo continua no lugar)',

    // Setup: shortcuts
    'Shortcuts': 'Atalhos',
    "Click a box, then press your shortcut. It's saved right away.": 'Clique em uma caixa e aperte o atalho. Ele é salvo na hora.',
    'Open bar': 'Abrir a barra',
    'Quick capture': 'Captura rápida',
    'Pin on top': 'Fixar no topo',
    'Click to change': 'Clique para mudar',
    'Reset to default': 'Voltar ao padrão',
    'Press keys… (Esc cancels)': 'Aperte as teclas… (Esc cancela)',
    'Checking…': 'Verificando…',
    'Not saved': 'Não foi salvo',
    "This key can't be used": 'Esta tecla não pode ser usada',
    'Add Ctrl, Alt or Win': 'Inclua Ctrl, Alt ou Win',
    '{error}. Pick another shortcut.': '{error}. Escolha outro atalho.',
    'Taken by another app': 'Em uso por outro programa',
    'Not a valid shortcut': 'Atalho inválido',
    'Already used for {name}': 'Já usado em: {name}',

    // Setup: where the note opens
    'When I open the bar': 'Quando eu abrir a barra',
    'Start at the top': 'Começar do topo',
    'Always open the note at the beginning.': 'A nota sempre abre no começo.',
    'Where I left off': 'Onde eu parei',
    'Go back to the same spot, for each note.': 'Volta ao mesmo ponto, em cada nota.',
    'Go to the end': 'Ir para o final',
    'Ready to add text after the last line.': 'Pronta para escrever depois da última linha.',

    // Setup: themes
    'Theme': 'Tema',
    'Follow Windows light/dark mode': 'Segue o modo claro/escuro do Windows',
    'Dark': 'Escuro',
    'Light': 'Claro',
    'Akira (light)': 'Akira (claro)',
    'Cassette (retro tape)': 'Cassette (fita retrô)',
    'My themes': 'Meus temas',
    'New': 'Novo',
    'New theme, starting from the colors you have now': 'Novo tema, a partir das cores que você usa agora',
    'Open folder': 'Abrir pasta',
    'Open the themes folder: add, edit or paste .css files there': 'Abrir a pasta de temas: adicione, edite ou cole arquivos .css nela',
    'No themes of your own yet. Click New, or put a .css file in the themes folder.': 'Você ainda não tem temas próprios. Clique em Novo ou coloque um arquivo .css na pasta de temas.',
    'Theme name (Enter to rename)': 'Nome do tema (Enter para renomear)',
    'Duplicate': 'Duplicar',
    'Reset to the Dark or Light colors': 'Voltar às cores do tema Escuro ou Claro',
    'Delete (goes to the Recycle Bin)': 'Excluir (vai para a Lixeira)',
    'Delete "{name}"? The file goes to the Recycle Bin.': 'Excluir "{name}"? O arquivo vai para a Lixeira.',
    'Saved in {file}. You can also edit that file directly.': 'Salvo em {file}. Você também pode editar esse arquivo.',
    'Skipped, not a color: {list}': 'Ignorado, não é uma cor: {list}',
    'My theme': 'Meu tema',
    '{name} copy': '{name} cópia',
    'Theme file not found': 'Arquivo do tema não encontrado',
    'Pick a color': 'Escolher uma cor',
    'Background': 'Fundo',
    'Text': 'Texto',
    'Accent': 'Destaque',
    'Heading 1': 'Título 1',
    'Heading 2': 'Título 2',
    'Heading 3': 'Título 3',
    'Bold': 'Negrito',
    'Italic': 'Itálico',
    'Links': 'Links',
    'Code': 'Código',
    'Bullets': 'Marcadores',
    'Done tasks': 'Tarefas feitas',

    // Setup: footer
    'Start with Windows': 'Iniciar com o Windows',
    'Keeps the hotkey ready after boot.': 'Deixa o atalho pronto assim que o PC liga.',
    'Save': 'Salvar',
    'Quit': 'Sair',
    'Quit the app completely': 'Fechar o programa por completo',

    // Editor
    'Task (- [ ] )': 'Tarefa (- [ ] )',
    'Bullet list (- )': 'Lista (- )',
    'Timestamp': 'Data e hora',
    'Divider (---)': 'Linha divisória (---)',
    'Divider': 'Linha divisória',
    'More tools': 'Mais ferramentas',
    'Normal: live preview': 'Normal: texto formatado',
    'Origin': 'Código',
    'Origin: raw Markdown': 'Código: Markdown puro',
    'Start writing… it saves to your .md file.': 'Comece a escrever… salva direto no seu arquivo .md.',
    'Copy block': 'Copiar bloco',
    'Copy': 'Copiar',
    'Copied ✓': 'Copiado ✓',
    'Failed': 'Falhou',
    'Fold': 'Recolher',
    'Unfold': 'Expandir',

    // Footer
    'Synced': 'Sincronizado',
    'Synced from Obsidian': 'Atualizado pelo Obsidian',
    'Saving…': 'Salvando…',
    'Saved': 'Salvo',
    'Save error': 'Erro ao salvar',
    '{words} words · {lines} lines': '{words} palavras · {lines} linhas',
    'Note text size': 'Tamanho do texto da nota',
    'Smaller text (Ctrl + scroll down, or Ctrl+-)': 'Texto menor (Ctrl + rolar para baixo, ou Ctrl+-)',
    'Back to the default size (Ctrl+0)': 'Voltar ao tamanho padrão (Ctrl+0)',
    'Larger text (Ctrl + scroll up, or Ctrl++)': 'Texto maior (Ctrl + rolar para cima, ou Ctrl++)',
    'Window transparency': 'Transparência da janela',
    'Opacity': 'Opacidade',

    // Note menu
    'No favorites yet. Add the notes you switch between.': 'Nenhuma favorita ainda. Adicione as notas que você mais usa.',
    'Add current note': 'Adicionar a nota atual',
    'Add another note…': 'Adicionar outra nota…',
    'Something went wrong': 'Algo deu errado',

    // Files and links
    'Up to {max} favorites. Remove one first.': 'Até {max} favoritas. Remova uma antes.',
    'Please select or enter a valid .md file path.': 'Escolha ou digite o caminho de um arquivo .md válido.',
    'Cannot access or create file at that path: {message}': 'Não foi possível abrir ou criar o arquivo nesse caminho: {message}',
    'File not found. It may have been moved or renamed.': 'Arquivo não encontrado. Ele pode ter sido movido ou renomeado.',
    'Select Your Single Obsidian Note (.md)': 'Escolha a sua nota do Obsidian (.md)',
    'Select .md Note': 'Escolher nota .md',
    'Markdown Note (*.md)': 'Nota Markdown (*.md)',
    'Only web, mail and Obsidian links open': 'Só abrem links da web, de e-mail e do Obsidian',
    'This note is not inside an Obsidian vault': 'Esta nota não está dentro de um cofre do Obsidian',

    // Tray
    'Obsidian Slim Bar — press {hotkey} anytime': 'Obsidian Slim Bar — aperte {hotkey} quando quiser',
    'Open Bar ({hotkey})': 'Abrir a barra ({hotkey})',
    'Quick Capture ({hotkey})': 'Captura rápida ({hotkey})',
    'Collapse to Slim Bar': 'Recolher a barra',
    'Show Slim Bar': 'Mostrar a barra fina',
    '✓ Pinned Always on Top': '✓ Fixada no topo',
    'Pin Always on Top': 'Fixar no topo',
    '✓ Starts with Windows': '✓ Inicia com o Windows',
    'Open Note in Obsidian': 'Abrir a nota no Obsidian',
    'Quit Completely': 'Fechar o programa',
  };

  let language = 'en';

  // Windows' language ("pt-BR", "pt-PT", "en-US"…) -> one of ours
  const fromLocale = (locale) => (/^pt\b/i.test(locale || '') ? 'pt-BR' : 'en');

  function setLanguage(next) {
    language = LANGUAGES.includes(next) ? next : 'en';
  }

  function t(text, values) {
    const found = language === 'pt-BR' && Object.hasOwn(PT, text) ? PT[text] : text;
    return values ? found.replace(/\{(\w+)\}/g, (m, key) => (key in values ? String(values[key]) : m)) : found;
  }

  return { LANGUAGES, t, setLanguage, fromLocale, isKnown: (text) => Object.hasOwn(PT, text) };
});
