/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const TRANSLATIONS = {
  en: {
    months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    cats: {Groceries:'Groceries',Transport:'Transport',Home:'Home',Fun:'Fun',Other:'Other'},
    catKeys: ['Groceries','Transport','Home','Fun','Other'],
    used: 'USED', spent: 'Spent', remaining: 'Remaining',
    projection: 'End-of-month projection',
    catChart: 'Expenses by category', lastExpenses: 'Latest expenses',
    noExpenses: 'No expenses yet', noData: 'No data',
    shoppingList: 'Shopping list', noShopping: 'No items in your list',
    shopDescPlaceholder: 'e.g. New shoes…', addItem: 'Add item',
    addTitle: ['New ','Expense'],
    amount: 'Amount', category: 'Category', description: 'Description',
    descPlaceholder: 'e.g. Birthday gift…',
    recurring: 'Recurring expense', recurringSub: 'Repeats every month',
    addBtn: 'Add Expense',
    historyTitle: ['Histo','ry'],
    allCats: 'All categories', noExpensesHist: 'No expenses',
    statsTitle: ['Statis','tics'],
    catDist: 'Category distribution', monthlyTrend: 'Monthly trend', insufficientData: 'Insufficient data',
    settingsTitle: ['Sett','ings'],
    language: 'Language',
    monthlyBudget: 'Monthly budget', budgetSaved: 'Budget saved', saveBudget: 'Save',
    warnThreshold: 'Orange warning threshold', warnSub: 'Alert when you exceed this % of budget',
    recurringExpenses: 'Recurring expenses', noRecurring: 'No recurring expenses',
    tutorialTitle: '📲 Add to Home Screen',
    deleteSub: 'Delete all expenses and budgets from every month',
    deleteAll: 'Delete all data',
    navHome: 'Home', navHist: 'History', navStats: 'Stats', navSet: 'Settings',
    editExpense: 'Edit expense', editAmount: 'Amount', editDesc: 'Description',
    deleteBtn: 'Delete', saveBtn: 'Save',
    chipOk: 'Everything on track', chipWarn: 'You have used {pct}% of your budget',
    chipDanger: 'Running out of budget!', chipEmpty: 'Budget exhausted',
    confirmDeleteExp: 'Delete this expense?', confirmDeleteAll: 'Delete ALL data? This action is irreversible.',
    noExportData: 'No expenses to export',
    csvHeaders: 'Date,Category,Amount,Description,Recurring',
    csvYes: 'Yes', csvNo: 'No',
    recBadge: '↻ recurring',
    tutS1Title:'Open MoneyFlow in Safari',tutS1Desc:'Make sure you are using Safari. Chrome and other browsers do not support installation as an app on iPhone.',
    tutS2Title:'Tap the Share button',tutS2Desc:'At the bottom center you\'ll find the icon with an arrow pointing up. Tap it to open the share menu.',
    tutS3Title:'Scroll and tap "Add to Home Screen"',tutS3Desc:'In the menu that appears from the bottom, scroll to find this item with the "+" icon. Tap it.',
    tutS4Title:'Confirm with "Add"',tutS4Desc:'A preview will appear with the app name. Tap "Add" in the top right corner to complete the installation.',
    tutSafariTip:'On iOS, apps added via Safari run full screen without the browser bar, just like a native app.',
    tutC1Title:'Open MoneyFlow in Chrome',tutC1Desc:'On Android, use Chrome for the best experience. On iPhone, Safari is preferred, but Chrome works too.',
    tutC2Title:'Tap the three dots in the top right',tutC2Desc:'Chrome\'s main menu opens by tapping "⋮" in the top right corner.',
    tutC3Title:'Select "Add to Home Screen"',tutC3Desc:'In the dropdown menu, look for "Add to Home Screen" or "Install app". On Android a banner may also appear automatically.',
    tutC4Title:'Tap "Add" to confirm',tutC4Desc:'A confirmation popup will appear. Tap "Add" and the MoneyFlow icon will appear on your Home Screen.',
    tutChromeTip:'On Android with Chrome, the app is installed as a PWA and appears in your app list with its own icon and splash screen.',
    tapHere:'TAP HERE', svgMessages:'Messages', svgAddHome:'Add to Home Screen',
    svgCancel:'Cancel', svgAddToHome:'Add to Home', svgAdd:'Add',
    svgNewTab:'🔖  New tab', svgBookmarks:'⭐  Bookmarks', svgAddHome2:'📲  Add to Home', svgPrint:'🖨️  Print',
  },
  it: {
    months: ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
    cats: {Groceries:'Alimentari',Transport:'Trasporti',Home:'Casa',Fun:'Svago',Other:'Altro'},
    catKeys: ['Groceries','Transport','Home','Fun','Other'],
    used:'USATO',spent:'Speso',remaining:'Residuo',
    projection:'Proiezione fine mese',
    catChart:'Spese per categoria',lastExpenses:'Ultime spese',
    noExpenses:'Nessuna spesa ancora',noData:'Nessun dato',
    shoppingList:'Lista della spesa',noShopping:'Nessun articolo in lista',
    shopDescPlaceholder:'Es. Scarpe nuove…',addItem:'Aggiungi articolo',
    addTitle:['Nuova ','Spesa'],
    amount:'Importo',category:'Categoria',description:'Descrizione',
    descPlaceholder:'Es. Regalo compleanno…',
    recurring:'Spesa ricorrente',recurringSub:'Si ripete ogni mese',
    addBtn:'Aggiungi Spesa',
    historyTitle:['Crono','logia'],
    allCats:'Tutte le categorie',noExpensesHist:'Nessuna spesa',
    statsTitle:['Statisti','che'],
    catDist:'Distribuzione categorie',monthlyTrend:'Andamento mensile',insufficientData:'Dati insufficienti',
    settingsTitle:['Impo','stazioni'],
    language:'Lingua',
    monthlyBudget:'Budget mensile',budgetSaved:'Budget salvato',saveBudget:'Salva',
    warnThreshold:'Soglia avviso arancione',warnSub:'Avviso quando superi questa % del budget',
    recurringExpenses:'Spese ricorrenti',noRecurring:'Nessuna spesa ricorrente',
    tutorialTitle:'📲 Aggiungi alla schermata Home',
    deleteSub:'Cancella spese e budget di tutti i mesi',
    deleteAll:'Elimina tutto',
    navHome:'Home',navHist:'Storico',navStats:'Stats',navSet:'Set',
    editExpense:'Modifica spesa',editAmount:'Importo',editDesc:'Descrizione',
    deleteBtn:'Elimina',saveBtn:'Salva',
    chipOk:'Tutto sotto controllo',chipWarn:'Hai usato il {pct}% del budget',
    chipDanger:'Stai esaurendo il budget!',chipEmpty:'Budget esaurito',
    confirmDeleteExp:'Eliminare questa spesa?',confirmDeleteAll:'Eliminare TUTTI i dati? Questa azione è irreversibile.',
    noExportData:'Nessuna spesa da esportare',
    csvHeaders:'Data,Categoria,Importo,Descrizione,Ricorrente',
    csvYes:'Sì',csvNo:'No',
    recBadge:'↻ ricorrente',
    tutS1Title:'Apri MoneyFlow in Safari',tutS1Desc:'Assicurati di usare Safari. Chrome e altri browser non supportano l\'installazione come app su iPhone.',
    tutS2Title:'Tocca il pulsante Condividi',tutS2Desc:'In basso al centro trovi l\'icona con la freccia verso l\'alto. Toccala per aprire il menu di condivisione.',
    tutS3Title:'Scorri e tocca "Aggiungi a schermata Home"',tutS3Desc:'Nel menu dal basso, scorri le opzioni per trovare questa voce con l\'icona "+". Toccala.',
    tutS4Title:'Conferma con "Aggiungi"',tutS4Desc:'Apparirà un\'anteprima con il nome dell\'app. Tocca "Aggiungi" in alto a destra per completare l\'installazione.',
    tutSafariTip:'Su iOS, le app aggiunte via Safari funzionano a schermo intero senza la barra di Safari, esattamente come un\'app nativa.',
    tutC1Title:'Apri MoneyFlow in Chrome',tutC1Desc:'Su Android usa Chrome per la migliore esperienza. Su iPhone preferisci Safari, ma Chrome funziona comunque.',
    tutC2Title:'Tocca i tre puntini in alto a destra',tutC2Desc:'Il menu principale di Chrome si apre toccando "⋮" nell\'angolo in alto a destra.',
    tutC3Title:'Seleziona "Aggiungi a schermata Home"',tutC3Desc:'Nel menu a tendina cerca "Aggiungi a schermata Home" o "Installa app". Su Android potrebbe apparire anche un banner automatico.',
    tutC4Title:'Tocca "Aggiungi" per confermare',tutC4Desc:'Apparirà un popup di conferma. Tocca "Aggiungi" e l\'icona di MoneyFlow apparirà nella schermata Home.',
    tutChromeTip:'Su Android con Chrome, l\'app viene installata come PWA e appare nella lista delle app con icona e splash screen.',
    tapHere:'TOCCA QUI',svgMessages:'Messaggi',svgAddHome:'Aggiungi a schermata Home',
    svgCancel:'Annulla',svgAddToHome:'Aggiungi a Home',svgAdd:'Aggiungi',
    svgNewTab:'🔖  Nuova scheda',svgBookmarks:'⭐  Aggiungi preferiti',svgAddHome2:'📲  Aggiungi a Home',svgPrint:'🖨️  Stampa',
  },
  es: {
    months:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
    cats:{Groceries:'Compras',Transport:'Transporte',Home:'Hogar',Fun:'Ocio',Other:'Otro'},
    catKeys:['Groceries','Transport','Home','Fun','Other'],
    used:'USADO',spent:'Gastado',remaining:'Restante',
    projection:'Proyección fin de mes',catChart:'Gastos por categoría',lastExpenses:'Últimos gastos',
    noExpenses:'Sin gastos aún',noData:'Sin datos',addTitle:['Nuevo ','Gasto'],
    shoppingList:'Lista de compras',noShopping:'Sin artículos en la lista',
    shopDescPlaceholder:'Ej. Zapatos nuevos…',addItem:'Añadir artículo',
    amount:'Importe',category:'Categoría',description:'Descripción',descPlaceholder:'Ej. Regalo cumpleaños…',
    recurring:'Gasto recurrente',recurringSub:'Se repite cada mes',addBtn:'Añadir Gasto',
    historyTitle:['Histo','rial'],allCats:'Todas las categorías',noExpensesHist:'Sin gastos',
    statsTitle:['Estadís','ticas'],catDist:'Distribución por categoría',monthlyTrend:'Tendencia mensual',insufficientData:'Datos insuficientes',
    settingsTitle:['Ajus','tes'],language:'Idioma',
    monthlyBudget:'Presupuesto mensual',budgetSaved:'Presupuesto guardado',saveBudget:'Guardar',
    warnThreshold:'Umbral de aviso naranja',warnSub:'Aviso cuando superes este % del presupuesto',
    recurringExpenses:'Gastos recurrentes',noRecurring:'Sin gastos recurrentes',
    tutorialTitle:'📲 Añadir a pantalla de inicio',deleteSub:'Eliminar todos los gastos y presupuestos',deleteAll:'Eliminar todo',
    navHome:'Inicio',navHist:'Historial',navStats:'Stats',navSet:'Ajustes',
    editExpense:'Editar gasto',editAmount:'Importe',editDesc:'Descripción',deleteBtn:'Eliminar',saveBtn:'Guardar',
    chipOk:'Todo bajo control',chipWarn:'Has usado el {pct}% del presupuesto',chipDanger:'¡Casi sin presupuesto!',chipEmpty:'Presupuesto agotado',
    confirmDeleteExp:'¿Eliminar este gasto?',confirmDeleteAll:'¿Eliminar TODOS los datos? Esta acción es irreversible.',
    noExportData:'Sin gastos para exportar',csvHeaders:'Fecha,Categoría,Importe,Descripción,Recurrente',csvYes:'Sí',csvNo:'No',recBadge:'↻ recurrente',
    tutS1Title:'Abre MoneyFlow en Safari',tutS1Desc:'Asegúrate de usar Safari. Chrome y otros navegadores no soportan la instalación como app en iPhone.',
    tutS2Title:'Toca el botón Compartir',tutS2Desc:'En la parte inferior central encontrarás el icono con una flecha hacia arriba. Tócalo para abrir el menú.',
    tutS3Title:'Desplázate y toca "Añadir a inicio"',tutS3Desc:'En el menú que aparece desde abajo, desplázate para encontrar esta opción con el icono "+". Tócala.',
    tutS4Title:'Confirma con "Añadir"',tutS4Desc:'Aparecerá una vista previa con el nombre de la app. Toca "Añadir" arriba a la derecha para completar la instalación.',
    tutSafariTip:'En iOS, las apps añadidas con Safari funcionan a pantalla completa sin la barra del navegador.',
    tutC1Title:'Abre MoneyFlow en Chrome',tutC1Desc:'En Android usa Chrome. En iPhone es mejor Safari, pero Chrome también funciona.',
    tutC2Title:'Toca los tres puntos arriba a la derecha',tutC2Desc:'El menú principal de Chrome se abre tocando "⋮" en la esquina superior derecha.',
    tutC3Title:'Selecciona "Añadir a pantalla de inicio"',tutC3Desc:'Busca "Añadir a pantalla de inicio" o "Instalar app". En Android también puede aparecer un banner automático.',
    tutC4Title:'Toca "Añadir" para confirmar',tutC4Desc:'Aparecerá un popup de confirmación. Toca "Añadir" y el icono de MoneyFlow aparecerá en tu pantalla de inicio.',
    tutChromeTip:'En Android con Chrome, la app se instala como PWA y aparece en la lista de apps con su propio icono.',
    tapHere:'TOCA AQUÍ',svgMessages:'Mensajes',svgAddHome:'Añadir a inicio',svgCancel:'Cancelar',svgAddToHome:'Añadir a Inicio',svgAdd:'Añadir',
    svgNewTab:'🔖  Nueva pestaña',svgBookmarks:'⭐  Favoritos',svgAddHome2:'📲  Añadir a Inicio',svgPrint:'🖨️  Imprimir',
  },
  fr: {
    months:['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
    cats:{Groceries:'Courses',Transport:'Transport',Home:'Maison',Fun:'Loisirs',Other:'Autre'},
    catKeys:['Groceries','Transport','Home','Fun','Other'],
    used:'UTILISÉ',spent:'Dépensé',remaining:'Restant',
    projection:'Projection fin de mois',catChart:'Dépenses par catégorie',lastExpenses:'Dernières dépenses',
    noExpenses:'Aucune dépense',noData:'Aucune donnée',addTitle:['Nouvelle ','Dépense'],
    shoppingList:'Liste de courses',noShopping:'Aucun article dans la liste',
    shopDescPlaceholder:'Ex. Nouvelles chaussures…',addItem:'Ajouter un article',
    amount:'Montant',category:'Catégorie',description:'Description',descPlaceholder:'Ex. Cadeau anniversaire…',
    recurring:'Dépense récurrente',recurringSub:'Se répète chaque mois',addBtn:'Ajouter la dépense',
    historyTitle:['Histo','rique'],allCats:'Toutes les catégories',noExpensesHist:'Aucune dépense',
    statsTitle:['Statis','tiques'],catDist:'Répartition par catégorie',monthlyTrend:'Tendance mensuelle',insufficientData:'Données insuffisantes',
    settingsTitle:['Para','mètres'],language:'Langue',
    monthlyBudget:'Budget mensuel',budgetSaved:'Budget enregistré',saveBudget:'Enregistrer',
    warnThreshold:'Seuil d\'alerte orange',warnSub:'Alerte quand vous dépassez ce % du budget',
    recurringExpenses:'Dépenses récurrentes',noRecurring:'Aucune dépense récurrente',
    tutorialTitle:'📲 Ajouter à l\'écran d\'accueil',deleteSub:'Supprimer toutes les dépenses et budgets',deleteAll:'Tout supprimer',
    navHome:'Accueil',navHist:'Historique',navStats:'Stats',navSet:'Réglages',
    editExpense:'Modifier la dépense',editAmount:'Montant',editDesc:'Description',deleteBtn:'Supprimer',saveBtn:'Enregistrer',
    chipOk:'Tout sous contrôle',chipWarn:'Vous avez utilisé {pct}% du budget',chipDanger:'Budget presque épuisé !',chipEmpty:'Budget épuisé',
    confirmDeleteExp:'Supprimer cette dépense ?',confirmDeleteAll:'Supprimer TOUTES les données ? Cette action est irréversible.',
    noExportData:'Aucune dépense à exporter',csvHeaders:'Date,Catégorie,Montant,Description,Récurrent',csvYes:'Oui',csvNo:'Non',recBadge:'↻ récurrent',
    tutS1Title:'Ouvrez MoneyFlow dans Safari',tutS1Desc:'Assurez-vous d\'utiliser Safari. Chrome et autres navigateurs ne supportent pas l\'installation comme app sur iPhone.',
    tutS2Title:'Appuyez sur le bouton Partager',tutS2Desc:'En bas au centre, trouvez l\'icône avec une flèche vers le haut. Appuyez dessus.',
    tutS3Title:'Faites défiler et appuyez sur "Sur l\'écran d\'accueil"',tutS3Desc:'Dans le menu qui apparaît, faites défiler pour trouver cette option avec l\'icône "+". Appuyez dessus.',
    tutS4Title:'Confirmez avec "Ajouter"',tutS4Desc:'Un aperçu apparaîtra. Appuyez sur "Ajouter" en haut à droite pour terminer l\'installation.',
    tutSafariTip:'Sur iOS, les apps ajoutées via Safari fonctionnent en plein écran sans la barre du navigateur.',
    tutC1Title:'Ouvrez MoneyFlow dans Chrome',tutC1Desc:'Sur Android, utilisez Chrome. Sur iPhone, Safari est préférable, mais Chrome fonctionne aussi.',
    tutC2Title:'Appuyez sur les trois points en haut à droite',tutC2Desc:'Le menu Chrome s\'ouvre en appuyant sur "⋮" en haut à droite.',
    tutC3Title:'Sélectionnez "Ajouter à l\'écran d\'accueil"',tutC3Desc:'Cherchez "Ajouter à l\'écran d\'accueil" ou "Installer l\'app".',
    tutC4Title:'Appuyez sur "Ajouter" pour confirmer',tutC4Desc:'Une popup de confirmation apparaîtra. Appuyez sur "Ajouter" pour terminer.',
    tutChromeTip:'Sur Android avec Chrome, l\'app est installée comme PWA avec sa propre icône.',
    tapHere:'APPUYEZ ICI',svgMessages:'Messages',svgAddHome:'Sur l\'écran d\'accueil',svgCancel:'Annuler',svgAddToHome:'Ajouter à l\'accueil',svgAdd:'Ajouter',
    svgNewTab:'🔖  Nouvel onglet',svgBookmarks:'⭐  Favoris',svgAddHome2:'📲  Ajouter à l\'accueil',svgPrint:'🖨️  Imprimer',
  },
  de: {
    months:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
    cats:{Groceries:'Lebensmittel',Transport:'Transport',Home:'Zuhause',Fun:'Freizeit',Other:'Sonstiges'},
    catKeys:['Groceries','Transport','Home','Fun','Other'],
    used:'GENUTZT',spent:'Ausgegeben',remaining:'Verbleibend',
    projection:'Prognose Monatsende',catChart:'Ausgaben nach Kategorie',lastExpenses:'Letzte Ausgaben',
    noExpenses:'Noch keine Ausgaben',noData:'Keine Daten',addTitle:['Neue ','Ausgabe'],
    shoppingList:'Einkaufsliste',noShopping:'Keine Artikel in der Liste',
    shopDescPlaceholder:'z.B. Neue Schuhe…',addItem:'Artikel hinzufügen',
    amount:'Betrag',category:'Kategorie',description:'Beschreibung',descPlaceholder:'z.B. Geburtstagsgeschenk…',
    recurring:'Wiederkehrende Ausgabe',recurringSub:'Wiederholt sich jeden Monat',addBtn:'Ausgabe hinzufügen',
    historyTitle:['Verla','uf'],allCats:'Alle Kategorien',noExpensesHist:'Keine Ausgaben',
    statsTitle:['Statis','tiken'],catDist:'Kategorieverteilung',monthlyTrend:'Monatlicher Verlauf',insufficientData:'Unzureichende Daten',
    settingsTitle:['Einstel','lungen'],language:'Sprache',
    monthlyBudget:'Monatsbudget',budgetSaved:'Budget gespeichert',saveBudget:'Speichern',
    warnThreshold:'Orange Warnschwelle',warnSub:'Warnung wenn Sie diesen % des Budgets überschreiten',
    recurringExpenses:'Wiederkehrende Ausgaben',noRecurring:'Keine wiederkehrenden Ausgaben',
    tutorialTitle:'📲 Zum Startbildschirm hinzufügen',deleteSub:'Alle Ausgaben und Budgets löschen',deleteAll:'Alles löschen',
    navHome:'Start',navHist:'Verlauf',navStats:'Stats',navSet:'Einst.',
    editExpense:'Ausgabe bearbeiten',editAmount:'Betrag',editDesc:'Beschreibung',deleteBtn:'Löschen',saveBtn:'Speichern',
    chipOk:'Alles im Rahmen',chipWarn:'Sie haben {pct}% des Budgets verwendet',chipDanger:'Budget fast aufgebraucht!',chipEmpty:'Budget aufgebraucht',
    confirmDeleteExp:'Diese Ausgabe löschen?',confirmDeleteAll:'ALLE Daten löschen? Diese Aktion ist unwiderruflich.',
    noExportData:'Keine Ausgaben zum Exportieren',csvHeaders:'Datum,Kategorie,Betrag,Beschreibung,Wiederkehrend',csvYes:'Ja',csvNo:'Nein',recBadge:'↻ wiederkehrend',
    tutS1Title:'Öffne MoneyFlow in Safari',tutS1Desc:'Stelle sicher, dass du Safari verwendest. Chrome und andere Browser unterstützen keine App-Installation auf dem iPhone.',
    tutS2Title:'Tippe auf den Teilen-Button',tutS2Desc:'Unten in der Mitte findest du das Symbol mit einem Pfeil nach oben. Tippe darauf.',
    tutS3Title:'Scrolle zu "Zum Home-Bildschirm"',tutS3Desc:'Scrolle im Menü nach unten, um diese Option mit dem "+" Symbol zu finden.',
    tutS4Title:'Bestätige mit "Hinzufügen"',tutS4Desc:'Eine Vorschau erscheint. Tippe oben rechts auf "Hinzufügen".',
    tutSafariTip:'Auf iOS laufen Apps, die über Safari hinzugefügt wurden, vollbildschirmig ohne Browserleiste.',
    tutC1Title:'Öffne MoneyFlow in Chrome',tutC1Desc:'Auf Android verwende Chrome. Auf iPhone ist Safari bevorzugt, aber Chrome funktioniert auch.',
    tutC2Title:'Tippe auf die drei Punkte oben rechts',tutC2Desc:'Das Chrome-Menü öffnet sich durch Tippen auf "⋮" oben rechts.',
    tutC3Title:'Wähle "Zum Startbildschirm hinzufügen"',tutC3Desc:'Suche nach "Zum Startbildschirm" oder "App installieren".',
    tutC4Title:'Tippe auf "Hinzufügen" zum Bestätigen',tutC4Desc:'Ein Bestätigungs-Popup erscheint. Tippe auf "Hinzufügen".',
    tutChromeTip:'Auf Android mit Chrome wird die App als PWA mit eigenem Symbol installiert.',
    tapHere:'HIER TIPPEN',svgMessages:'Nachrichten',svgAddHome:'Zum Startbildschirm',svgCancel:'Abbrechen',svgAddToHome:'Zum Start hinzufügen',svgAdd:'Hinzufügen',
    svgNewTab:'🔖  Neuer Tab',svgBookmarks:'⭐  Lesezeichen',svgAddHome2:'📲  Zum Start',svgPrint:'🖨️  Drucken',
  },
  pt: {
    months:['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],
    cats:{Groceries:'Compras',Transport:'Transporte',Home:'Casa',Fun:'Lazer',Other:'Outro'},
    catKeys:['Groceries','Transport','Home','Fun','Other'],
    used:'USADO',spent:'Gasto',remaining:'Restante',
    projection:'Projeção fim do mês',catChart:'Gastos por categoria',lastExpenses:'Últimos gastos',
    noExpenses:'Nenhum gasto ainda',noData:'Sem dados',addTitle:['Novo ','Gasto'],
    shoppingList:'Lista de compras',noShopping:'Nenhum item na lista',
    shopDescPlaceholder:'Ex. Sapatos novos…',addItem:'Adicionar item',
    amount:'Valor',category:'Categoria',description:'Descrição',descPlaceholder:'Ex. Presente aniversário…',
    recurring:'Gasto recorrente',recurringSub:'Repete-se todo mês',addBtn:'Adicionar Gasto',
    historyTitle:['Histó','rico'],allCats:'Todas as categorias',noExpensesHist:'Sem gastos',
    statsTitle:['Estatís','ticas'],catDist:'Distribuição por categoria',monthlyTrend:'Tendência mensal',insufficientData:'Dados insuficientes',
    settingsTitle:['Configu','rações'],language:'Idioma',
    monthlyBudget:'Orçamento mensal',budgetSaved:'Orçamento salvo',saveBudget:'Salvar',
    warnThreshold:'Limite de aviso laranja',warnSub:'Aviso quando ultrapassar esta % do orçamento',
    recurringExpenses:'Gastos recorrentes',noRecurring:'Nenhum gasto recorrente',
    tutorialTitle:'📲 Adicionar à tela inicial',deleteSub:'Excluir todos os gastos e orçamentos',deleteAll:'Excluir tudo',
    navHome:'Início',navHist:'Histórico',navStats:'Stats',navSet:'Config.',
    editExpense:'Editar gasto',editAmount:'Valor',editDesc:'Descrição',deleteBtn:'Excluir',saveBtn:'Salvar',
    chipOk:'Tudo sob controle',chipWarn:'Você usou {pct}% do orçamento',chipDanger:'Orçamento quase esgotado!',chipEmpty:'Orçamento esgotado',
    confirmDeleteExp:'Excluir este gasto?',confirmDeleteAll:'Excluir TODOS os dados? Esta ação é irreversível.',
    noExportData:'Nenhum gasto para exportar',csvHeaders:'Data,Categoria,Valor,Descrição,Recorrente',csvYes:'Sim',csvNo:'Não',recBadge:'↻ recorrente',
    tutS1Title:'Abra MoneyFlow no Safari',tutS1Desc:'Certifique-se de usar o Safari. O Chrome e outros navegadores não suportam instalação como app no iPhone.',
    tutS2Title:'Toque no botão Compartilhar',tutS2Desc:'Na parte inferior central você encontrará o ícone com uma seta para cima. Toque para abrir o menu.',
    tutS3Title:'Role e toque em "Adicionar à tela inicial"',tutS3Desc:'No menu que aparece, role as opções para encontrar este item com o ícone "+". Toque nele.',
    tutS4Title:'Confirme com "Adicionar"',tutS4Desc:'Uma prévia aparecerá com o nome do app. Toque em "Adicionar" no canto superior direito.',
    tutSafariTip:'No iOS, apps adicionados via Safari funcionam em tela cheia sem a barra do navegador.',
    tutC1Title:'Abra MoneyFlow no Chrome',tutC1Desc:'No Android, use o Chrome. No iPhone, o Safari é preferido, mas o Chrome também funciona.',
    tutC2Title:'Toque nos três pontos no canto superior direito',tutC2Desc:'O menu do Chrome se abre tocando em "⋮" no canto superior direito.',
    tutC3Title:'Selecione "Adicionar à tela inicial"',tutC3Desc:'Procure por "Adicionar à tela inicial" ou "Instalar app".',
    tutC4Title:'Toque em "Adicionar" para confirmar',tutC4Desc:'Um popup de confirmação aparecerá. Toque em "Adicionar".',
    tutChromeTip:'No Android com Chrome, o app é instalado como PWA com seu próprio ícone.',
    tapHere:'TOQUE AQUI',svgMessages:'Mensagens',svgAddHome:'Adicionar à tela inicial',svgCancel:'Cancelar',svgAddToHome:'Adicionar ao início',svgAdd:'Adicionar',
    svgNewTab:'🔖  Nova aba',svgBookmarks:'⭐  Favoritos',svgAddHome2:'📲  Adicionar ao início',svgPrint:'🖨️  Imprimir',
  }
};


/* Chiavi aggiunte: sezione "Aspetto", testi home non ancora tradotti */
const EXTRA = {
  en:{totalExp:'Total expenses',yourMoney:'Your money',viewAll:'View all',setBudget:'Set your monthly budget',projectionShort:'End of month',appearance:'Appearance',themeLight:'Light',themeDark:'Dark',themeAuto:'Auto',editLbl:'Edit'},
  it:{totalExp:'Spese totali',yourMoney:'I tuoi soldi',viewAll:'Vedi tutto',setBudget:'Imposta il budget mensile',projectionShort:'Fine mese',appearance:'Aspetto',themeLight:'Chiaro',themeDark:'Scuro',themeAuto:'Auto',editLbl:'Modifica'},
  es:{totalExp:'Gastos totales',yourMoney:'Tu dinero',viewAll:'Ver todo',setBudget:'Define tu presupuesto mensual',projectionShort:'Fin de mes',appearance:'Apariencia',themeLight:'Claro',themeDark:'Oscuro',themeAuto:'Auto',editLbl:'Editar'},
  fr:{totalExp:'Dépenses totales',yourMoney:'Votre argent',viewAll:'Tout voir',setBudget:'Définissez votre budget mensuel',projectionShort:'Fin de mois',appearance:'Apparence',themeLight:'Clair',themeDark:'Sombre',themeAuto:'Auto',editLbl:'Modifier'},
  de:{totalExp:'Gesamtausgaben',yourMoney:'Dein Geld',viewAll:'Alle anzeigen',setBudget:'Lege dein Monatsbudget fest',projectionShort:'Monatsende',appearance:'Darstellung',themeLight:'Hell',themeDark:'Dunkel',themeAuto:'Auto',editLbl:'Bearbeiten'},
  pt:{totalExp:'Gastos totais',yourMoney:'Seu dinheiro',viewAll:'Ver tudo',setBudget:'Defina seu orçamento mensal',projectionShort:'Fim do mês',appearance:'Aparência',themeLight:'Claro',themeDark:'Escuro',themeAuto:'Auto',editLbl:'Editar'},
};
Object.keys(EXTRA).forEach(l=>Object.assign(TRANSLATIONS[l],EXTRA[l]));
Object.entries({
  en:{accent:'Accent color',accentHint:'Pick the main color of the app',installTitle:'Install the app',installSub:'Add MoneyFlow to your home screen and use it like a native app, even offline',installBtn:'Install'},
  it:{accent:'Colore principale',accentHint:"Scegli il colore principale dell'app",installTitle:"Installa l'app",installSub:"Aggiungi MoneyFlow alla schermata Home e usala come un'app nativa, anche offline",installBtn:'Installa'},
  es:{accent:'Color principal',accentHint:'Elige el color principal de la app',installTitle:'Instalar la app',installSub:'Añade MoneyFlow a tu pantalla de inicio y úsala como una app nativa, incluso sin conexión',installBtn:'Instalar'},
  fr:{accent:'Couleur principale',accentHint:"Choisissez la couleur principale de l'app",installTitle:"Installer l'app",installSub:"Ajoutez MoneyFlow à l'écran d'accueil et utilisez-la comme une app native, même hors ligne",installBtn:'Installer'},
  de:{accent:'Hauptfarbe',accentHint:'Wähle die Hauptfarbe der App',installTitle:'App installieren',installSub:'Füge MoneyFlow zum Startbildschirm hinzu und nutze es wie eine native App – auch offline',installBtn:'Installieren'},
  pt:{accent:'Cor principal',accentHint:'Escolha a cor principal do app',installTitle:'Instalar o app',installSub:'Adicione o MoneyFlow à tela inicial e use como um app nativo, mesmo offline',installBtn:'Instalar'},
}).forEach(([l,o])=>Object.assign(TRANSLATIONS[l],o));

/* Entrate / uscite e pagina Movimenti (storico + statistiche unificati) */
const NEWT = {
  en:{
    income:'Income', balance:'Balance', expenses:'Expenses', typeOut:'Expense', typeIn:'Income',
    addTitleIn:['New ','Income'], addBtnIn:'Add Income', recurringIn:'Recurring income',
    navAct:'Activity', activityTitle:['Activ','ity'],
    lastTx:'Latest transactions', noTx:'No transactions yet', noTxHist:'No transactions', txTitle:'Transactions',
    incVsExp:'Income vs expenses', catOut:'Expenses by category', catIn:'Income by category',
    totalIn:'Total income', totalOut:'Total expenses',
    recurringTx:'Recurring transactions', noRecurringTx:'No recurring transactions',
    editTx:'Edit transaction', confirmDeleteTx:'Delete this transaction?',
    deleteSubTx:'Delete all transactions and budgets from every month',
    noExportTx:'No transactions to export', csvHeadersTx:'Date,Category,Amount,Description,Recurring,Type',
    csvIn:'Income', csvOut:'Expense',
    catsIn:{Salary:'Salary',Extra:'Side income',Gift:'Gift',Refund:'Refund',OtherIn:'Other'},
  },
  it:{
    income:'Entrate', balance:'Saldo', expenses:'Uscite', typeOut:'Uscita', typeIn:'Entrata',
    addTitleIn:['Nuova ','Entrata'], addBtnIn:'Aggiungi Entrata', recurringIn:'Entrata ricorrente',
    navAct:'Movimenti', activityTitle:['Movi','menti'],
    lastTx:'Ultimi movimenti', noTx:'Nessun movimento ancora', noTxHist:'Nessun movimento', txTitle:'Movimenti',
    incVsExp:'Entrate e uscite', catOut:'Uscite per categoria', catIn:'Entrate per categoria',
    totalIn:'Entrate totali', totalOut:'Uscite totali',
    recurringTx:'Movimenti ricorrenti', noRecurringTx:'Nessun movimento ricorrente',
    editTx:'Modifica movimento', confirmDeleteTx:'Eliminare questo movimento?',
    deleteSubTx:'Cancella movimenti e budget di tutti i mesi',
    noExportTx:'Nessun movimento da esportare', csvHeadersTx:'Data,Categoria,Importo,Descrizione,Ricorrente,Tipo',
    csvIn:'Entrata', csvOut:'Uscita',
    catsIn:{Salary:'Stipendio',Extra:'Extra',Gift:'Regalo',Refund:'Rimborso',OtherIn:'Altro'},
  },
  es:{
    income:'Ingresos', balance:'Saldo', expenses:'Gastos', typeOut:'Gasto', typeIn:'Ingreso',
    addTitleIn:['Nuevo ','Ingreso'], addBtnIn:'Añadir Ingreso', recurringIn:'Ingreso recurrente',
    navAct:'Movimientos', activityTitle:['Movi','mientos'],
    lastTx:'Últimos movimientos', noTx:'Sin movimientos aún', noTxHist:'Sin movimientos', txTitle:'Movimientos',
    incVsExp:'Ingresos y gastos', catOut:'Gastos por categoría', catIn:'Ingresos por categoría',
    totalIn:'Ingresos totales', totalOut:'Gastos totales',
    recurringTx:'Movimientos recurrentes', noRecurringTx:'Sin movimientos recurrentes',
    editTx:'Editar movimiento', confirmDeleteTx:'¿Eliminar este movimiento?',
    deleteSubTx:'Eliminar todos los movimientos y presupuestos',
    noExportTx:'Sin movimientos para exportar', csvHeadersTx:'Fecha,Categoría,Importe,Descripción,Recurrente,Tipo',
    csvIn:'Ingreso', csvOut:'Gasto',
    catsIn:{Salary:'Salario',Extra:'Extra',Gift:'Regalo',Refund:'Reembolso',OtherIn:'Otro'},
  },
  fr:{
    income:'Revenus', balance:'Solde', expenses:'Dépenses', typeOut:'Dépense', typeIn:'Revenu',
    addTitleIn:['Nouveau ','Revenu'], addBtnIn:'Ajouter un revenu', recurringIn:'Revenu récurrent',
    navAct:'Activité', activityTitle:['Activ','ité'],
    lastTx:'Dernières transactions', noTx:'Aucune transaction', noTxHist:'Aucune transaction', txTitle:'Transactions',
    incVsExp:'Revenus et dépenses', catOut:'Dépenses par catégorie', catIn:'Revenus par catégorie',
    totalIn:'Revenus totaux', totalOut:'Dépenses totales',
    recurringTx:'Transactions récurrentes', noRecurringTx:'Aucune transaction récurrente',
    editTx:'Modifier la transaction', confirmDeleteTx:'Supprimer cette transaction ?',
    deleteSubTx:'Supprimer toutes les transactions et budgets',
    noExportTx:'Aucune transaction à exporter', csvHeadersTx:'Date,Catégorie,Montant,Description,Récurrent,Type',
    csvIn:'Revenu', csvOut:'Dépense',
    catsIn:{Salary:'Salaire',Extra:'Extra',Gift:'Cadeau',Refund:'Remboursement',OtherIn:'Autre'},
  },
  de:{
    income:'Einnahmen', balance:'Saldo', expenses:'Ausgaben', typeOut:'Ausgabe', typeIn:'Einnahme',
    addTitleIn:['Neue ','Einnahme'], addBtnIn:'Einnahme hinzufügen', recurringIn:'Wiederkehrende Einnahme',
    navAct:'Aktivität', activityTitle:['Aktivi','tät'],
    lastTx:'Letzte Buchungen', noTx:'Noch keine Buchungen', noTxHist:'Keine Buchungen', txTitle:'Buchungen',
    incVsExp:'Einnahmen & Ausgaben', catOut:'Ausgaben nach Kategorie', catIn:'Einnahmen nach Kategorie',
    totalIn:'Gesamteinnahmen', totalOut:'Gesamtausgaben',
    recurringTx:'Wiederkehrende Buchungen', noRecurringTx:'Keine wiederkehrenden Buchungen',
    editTx:'Buchung bearbeiten', confirmDeleteTx:'Diese Buchung löschen?',
    deleteSubTx:'Alle Buchungen und Budgets löschen',
    noExportTx:'Keine Buchungen zum Exportieren', csvHeadersTx:'Datum,Kategorie,Betrag,Beschreibung,Wiederkehrend,Typ',
    csvIn:'Einnahme', csvOut:'Ausgabe',
    catsIn:{Salary:'Gehalt',Extra:'Nebenverdienst',Gift:'Geschenk',Refund:'Erstattung',OtherIn:'Sonstiges'},
  },
  pt:{
    income:'Receitas', balance:'Saldo', expenses:'Despesas', typeOut:'Despesa', typeIn:'Receita',
    addTitleIn:['Nova ','Receita'], addBtnIn:'Adicionar Receita', recurringIn:'Receita recorrente',
    navAct:'Atividade', activityTitle:['Ativi','dade'],
    lastTx:'Últimas transações', noTx:'Nenhuma transação ainda', noTxHist:'Nenhuma transação', txTitle:'Transações',
    incVsExp:'Receitas e despesas', catOut:'Despesas por categoria', catIn:'Receitas por categoria',
    totalIn:'Receitas totais', totalOut:'Despesas totais',
    recurringTx:'Transações recorrentes', noRecurringTx:'Nenhuma transação recorrente',
    editTx:'Editar transação', confirmDeleteTx:'Excluir esta transação?',
    deleteSubTx:'Excluir todas as transações e orçamentos',
    noExportTx:'Nenhuma transação para exportar', csvHeadersTx:'Data,Categoria,Valor,Descrição,Recorrente,Tipo',
    csvIn:'Receita', csvOut:'Despesa',
    catsIn:{Salary:'Salário',Extra:'Extra',Gift:'Presente',Refund:'Reembolso',OtherIn:'Outro'},
  },
};
Object.entries(NEWT).forEach(([l,o])=>{
  const {catsIn,...rest}=o;
  Object.assign(TRANSLATIONS[l],rest);
  Object.assign(TRANSLATIONS[l].cats,catsIn);
});


/* Prima configurazione: solo i testi dei bottoni, i titoli riusano language/appearance/monthlyBudget */
Object.entries({
  en:{setupNext:'Next',setupStart:'START'},
  it:{setupNext:'Avanti',setupStart:'INIZIA'},
  es:{setupNext:'Siguiente',setupStart:'EMPEZAR'},
  fr:{setupNext:'Suivant',setupStart:'COMMENCER'},
  de:{setupNext:'Weiter',setupStart:'LOS GEHT\'S'},
  pt:{setupNext:'Avançar',setupStart:'COMEÇAR'},
}).forEach(([l,o])=>Object.assign(TRANSLATIONS[l],o));

/* ══════════════════════════════════════
   STORAGE HELPERS
══════════════════════════════════════ */
/* Database: IndexedDB (db "moneyflow", store "kv", chiave → stringa).
   Tutti i dati stanno in una cache in memoria caricata all'avvio, così il resto dell'app
   resta sincrono; ogni scrittura viene poi salvata in IndexedDB in background.
   Le preferenze che servono prima del primo paint (lingua, tema, colore) sono duplicate
   anche in localStorage. Se IndexedDB non è disponibile si ripiega su localStorage. */
const DB=(function(){
  const NAME='moneyflow',STORE='kv',MIRROR=['lang','theme','accent','accentVars'];
  const mem=new Map();
  let db=null,ready=false,pending=0,failed=false,waiters=[];
  const ls={
    get(k){try{return localStorage.getItem(k)}catch(e){return null}},
    set(k,v){try{localStorage.setItem(k,v)}catch(e){}},
    del(k){try{localStorage.removeItem(k)}catch(e){}},
    keys(){const r=[];try{for(let i=0;i<localStorage.length;i++)r.push(localStorage.key(i))}catch(e){}return r}
  };
  function settle(){pending=Math.max(0,pending-1);if(!pending){const w=waiters;waiters=[];w.forEach(f=>f())}}
  function write(fn){
    if(!db)return;
    pending++;let once=false;
    const fin=bad=>{if(once)return;once=true;if(bad)failed=true;settle()};
    try{
      const tx=db.transaction(STORE,'readwrite');
      tx.oncomplete=()=>fin(false);tx.onerror=tx.onabort=()=>fin(true);
      fn(tx.objectStore(STORE));
    }catch(e){fin(true)}
  }
  function open(){return new Promise(res=>{
    if(!window.indexedDB)return res(null);
    let rq;try{rq=indexedDB.open(NAME,1)}catch(e){return res(null)}
    rq.onupgradeneeded=()=>{if(!rq.result.objectStoreNames.contains(STORE))rq.result.createObjectStore(STORE)};
    rq.onsuccess=()=>res(rq.result);
    rq.onerror=rq.onblocked=()=>res(null);
  })}
  function readAll(){return new Promise(res=>{
    const out=new Map();
    try{
      const tx=db.transaction(STORE,'readonly'),rq=tx.objectStore(STORE).openCursor();
      rq.onsuccess=()=>{const c=rq.result;if(c){out.set(c.key,c.value);c.continue()}};
      tx.oncomplete=()=>res(out);tx.onerror=tx.onabort=()=>res(null);
    }catch(e){res(null)}
  })}
  function flush(){return new Promise(r=>{pending?waiters.push(r):r()})}
  async function init(){
    db=await open();
    if(db){
      const data=await readAll();
      if(!data){db=null}
      else{
        mem.clear();data.forEach((v,k)=>mem.set(k,v));
        if(!mem.has('__migrated')){
          // primo avvio con IndexedDB: importa i dati salvati in precedenza in localStorage
          const copy=[];
          ls.keys().forEach(k=>{
            const v=k&&ls.get(k);
            if(v!=null&&!mem.has(k)){mem.set(k,v);copy.push([k,v]);}
          });
          mem.set('__migrated','1');
          failed=false;
          write(s=>{copy.forEach(([k,v])=>s.put(v,k));s.put('1','__migrated');});
          await flush();
          // se la copia è riuscita, toglie da localStorage tutto tranne le preferenze duplicate
          if(!failed)ls.keys().forEach(k=>{if(k&&!MIRROR.includes(k))ls.del(k)});
          else db=null;   // copia fallita: si continua con localStorage e si riprova al prossimo avvio
        }
      }
    }
    if(!db){mem.clear();ls.keys().forEach(k=>{if(k)mem.set(k,ls.get(k))});}
    MIRROR.forEach(k=>{if(mem.has(k))ls.set(k,mem.get(k))});
    ready=true;
    try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  }
  // rilegge da IndexedDB (utile se un'altra scheda ha modificato i dati)
  async function refresh(){
    if(!db||pending)return;
    const data=await readAll();
    if(data&&!pending){mem.clear();data.forEach((v,k)=>mem.set(k,v));}
  }
  return{
    init,refresh,flush,
    get(k){if(mem.has(k))return mem.get(k);if(!ready&&MIRROR.includes(k))return ls.get(k);return null},
    set(k,v){
      v=String(v);mem.set(k,v);
      if(db)write(s=>s.put(v,k));else ls.set(k,v);
      if(MIRROR.includes(k))ls.set(k,v);
    },
    remove(k){
      mem.delete(k);
      if(db)write(s=>s.delete(k));else ls.del(k);
      if(MIRROR.includes(k))ls.del(k);
    },
    keys(){return Array.from(mem.keys()).filter(k=>k!=='__migrated')}
  };
})();
function lsGet(k){return DB.get(k)}
function lsSet(k,v){DB.set(k,v)}
function readJSON(k,fb){try{const v=JSON.parse(DB.get(k));return v==null?fb:v}catch(e){return fb}}
const $=id=>document.getElementById(id);
/* ── Validazione dati (backup importati, memoria corrotta, numeri enormi) ── */
const MAX_MONEY=999999999.99;
function clampMoney(v){v=Math.round(parseFloat(v)*100)/100;return isFinite(v)&&v>=0&&v<=MAX_MONEY?v:NaN}
function cleanTx(x){
  if(!x||typeof x!=='object')return null;
  const a=Math.round(+x.amount*100)/100,d=Math.floor(+x.date);
  if(!isFinite(a)||a<=0||a>MAX_MONEY||!isFinite(d)||d<=0)return null;
  return{amount:a,cat:typeof x.cat==='string'?x.cat.slice(0,40):'Other',date:d,desc:typeof x.desc==='string'?x.desc.slice(0,40):'',recurring:!!x.recurring,type:x.type==='in'?'in':'out'};
}
function cleanRecurring(l){return(Array.isArray(l)?l:[]).map(r=>{const t=cleanTx(r&&{amount:r.amount,cat:r.cat,date:1,desc:r.desc,type:r.type});return t&&{amount:t.amount,cat:t.cat,desc:t.desc,type:t.type}}).filter(Boolean)}
function getRecurring(){return cleanRecurring(readJSON('recurring',[]))}
function cleanSavings(r){
  r=r&&typeof r==='object'?r:{};
  const g=a=>(Array.isArray(a)?a:[]).filter(x=>x&&typeof x.n==='string'&&+x.t>0&&+x.t<=MAX_MONEY).map(x=>({n:x.n.slice(0,40),t:Math.round(+x.t*100)/100}));
  return{on:!!r.on,off:/^\d{4}-\d{2}$/.test(r.off)?r.off:null,goals:g(r.goals).slice(0,1),done:g(r.done)};
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ══════════════════════════════════════
   STATE
══════════════════════════════════════ */
let currentLang = TRANSLATIONS[lsGet('lang')] ? lsGet('lang') : 'en';
let T = TRANSLATIONS[currentLang];
let themePref = ['light','dark','auto'].includes(lsGet('theme')) ? lsGet('theme') : 'auto';

const catIcons={Groceries:'🛒',Transport:'🚌',Home:'🏠',Fun:'🎮',Other:'📦',Salary:'💼',Extra:'💻',Gift:'🎁',Refund:'↩️',OtherIn:'💰'};
const catClass={Groceries:'cat-food',Transport:'cat-transport',Home:'cat-house',Fun:'cat-fun',Other:'cat-other',Salary:'cat-salary',Extra:'cat-extra',Gift:'cat-gift',Refund:'cat-refund',OtherIn:'cat-otherin'};
const catColors={Groceries:'#F97316',Transport:'#3B82F6',Home:'#22C55E',Fun:'#8B5CF6',Other:'#EC4899',Salary:'#16A34A',Extra:'#0D9488',Gift:'#CA8A04',Refund:'#0891B2',OtherIn:'#65A30D'};
const EXPENSE_KEYS=['Groceries','Transport','Home','Fun','Other'];
const INCOME_KEYS=['Salary','Extra','Gift','Refund','OtherIn'];
// ogni movimento ha type:'in' (entrata) o 'out' (uscita); i vecchi dati senza type sono uscite
const isIn=x=>!!x&&x.type==='in';
const needsDesc=c=>c==='Other'||c==='OtherIn';   // categorie "Altro": chiedono una descrizione
const sumAmt=l=>Math.round(l.reduce((a,x)=>a+x.amount,0)*100)/100;
function fmtSigned(n){n=Math.round((+n||0)*100)/100;return (n<0?'−':n>0?'+':'')+fmtMoney(Math.abs(n))}

function curKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function migrateMonthKeys(){
  // Converte le vecchie chiavi tipo "2026-7" nel nuovo formato "2026-07",
  // così l'ordinamento alfabetico dei mesi torna cronologicamente corretto.
  const oldKeyRe=/^(e_|b_|rec_applied_)(\d{4})-(\d{1,2})$/;
  const toMove=[];
  for(const k of DB.keys()){
    const m=k&&k.match(oldKeyRe);
    if(m&&m[3].length===1) toMove.push({oldKey:k,prefix:m[1],year:m[2],month:m[3]});
  }
  toMove.forEach(({oldKey,prefix,year,month})=>{
    const newKey=prefix+year+'-'+month.padStart(2,'0');
    if(DB.get(newKey)===null){
      DB.set(newKey,DB.get(oldKey));
    }else if(prefix==='e_'){
      // unisce le spese se esiste già una chiave nel nuovo formato
      const merged=readJSON(newKey,[]).concat(readJSON(oldKey,[]));
      DB.set(newKey,JSON.stringify(merged));
    }
    DB.remove(oldKey);
  });
}
let typeFilter='all';   // pagina Movimenti: 'all' | 'in' | 'out'
let catFilter='all';    // filtro categoria (si imposta toccando una riga del grafico)
let addType='out';      // pagina Nuovo: 'out' | 'in'
let selectedCat='Groceries';
let editingDate=null;
let viewingKey=curKey();

/* ══════════════════════════════════════
   THEME (chiaro / scuro / automatico)
══════════════════════════════════════ */
const darkMQ=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function resolveTheme(pref){return pref==='dark'||(pref==='auto'&&darkMQ&&darkMQ.matches)?'dark':'light'}
function applyTheme(){
  const t=resolveTheme(themePref);
  document.documentElement.setAttribute('data-theme',t);
  applyAccent();
}
function renderThemeButtons(){
  document.querySelectorAll('.theme-btn').forEach(b=>{
    const on=b.dataset.theme===themePref;
    b.classList.toggle('active',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
}
function setTheme(pref){
  if(!['light','dark','auto'].includes(pref))pref='auto';
  themePref=pref;lsSet('theme',pref);
  applyTheme();renderThemeButtons();haptic(8);
}
if(darkMQ){
  const onChange=()=>{if(themePref==='auto')applyTheme()};
  if(darkMQ.addEventListener)darkMQ.addEventListener('change',onChange);
  else if(darkMQ.addListener)darkMQ.addListener(onChange);
}


/* ══════════════════════════════════════
   ACCENT COLOR (colore principale)
══════════════════════════════════════ */
const DEFAULT_ACCENT='#8B5CF6';
const ACCENT_PRESETS=['#8B5CF6','#2563EB','#0D9488','#16A34A','#EA580C','#DB2777','#DC2626'];
let accent=/^#[0-9a-f]{6}$/i.test(lsGet('accent')||'')?lsGet('accent').toUpperCase():DEFAULT_ACCENT;

const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgb2hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hex2rgb(a),y=hex2rgb(b);return rgb2hex(x.map((v,i)=>v+(y[i]-v)*t))}; // t=0→a, t=1→b
function relLum(hex){return hex2rgb(hex).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)}
function contrastRatio(a,b){const x=relLum(a),y=relLum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function rgb2hsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;
  if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]}
function hsl2hex([h,s,l]){const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return rgb2hex([f(0)*255,f(8)*255,f(4)*255])}
// porta la luminanza del colore in una fascia in cui il bianco sopra resta leggibile (≥3:1)
// e il colore resta visibile sulle superfici scure: vale per qualsiasi colore scelto, anche giallo o nero
function fitAccent(hex){
  const [h,s0,l0]=rgb2hsl(hex2rgb(hex)),s=Math.min(1,Math.max(s0,.35)),LO=.14,HI=.27;
  const lum=l=>relLum(hsl2hex([h,s,l]));
  let L=lum(l0);if(L>=LO&&L<=HI&&s0>=.35)return hex.toUpperCase();
  const target=L>HI?HI:L<LO?LO:L;let a=.05,b=.95;
  for(let i=0;i<24;i++){const m=(a+b)/2;if(lum(m)<target)a=m;else b=m}
  return hsl2hex([h,s,(a+b)/2]).toUpperCase();
}
// produce le variabili CSS per un colore e una modalità (light|dark)
function accentVars(hex,mode){
  const base=fitAccent(hex),dark=mode==='dark',rgb=hex2rgb(base);
  const card=dark?'#1D1934':'#FFFFFF';
  const pl=dark?mix(base,'#1D1934',.72):mix(base,'#FFFFFF',.88);
  // testo accentato sopra la tinta chiara/scura (≥4.5:1)
  let pd=base,t=0;const need=c=>contrastRatio(c,pl)<4.5;
  if(dark){t=.5;pd=mix(base,'#FFFFFF',t);while(need(pd)&&t<1){t+=.05;pd=mix(base,'#FFFFFF',t)}}
  else{pd=base;while(need(pd)&&t<1){t+=.05;pd=mix(base,'#000000',t)}}
  // testo accentato sulle pillole bianche del banner (sempre sfondo bianco)
  let ink=base;t=0;while(contrastRatio(ink,'#FFFFFF')<4.5&&t<1){t+=.05;ink=mix(base,'#000000',t)}
  // icone/testo accentati sopra l'insight bar (sempre scura)
  const insBg=dark?'#2B2650':'#15121F';let ond=mix(base,'#FFFFFF',.5);t=.5;while(contrastRatio(ond,insBg)<4.5&&t<1){t+=.05;ond=mix(base,'#FFFFFF',t)}
  const top=dark
    ?`radial-gradient(120% 90% at 85% -10%,rgba(255,255,255,.16) 0%,transparent 55%),radial-gradient(90% 70% at 0% 100%,rgba(${hex2rgb(mix(base,'#000000',.55)).join(',')},.6) 0%,transparent 60%),linear-gradient(160deg,${mix(base,'#000000',.2)} 0%,${mix(base,'#000000',.32)} 55%,${mix(base,'#000000',.45)} 100%)`
    :`radial-gradient(120% 90% at 85% -10%,rgba(255,255,255,.28) 0%,transparent 55%),radial-gradient(90% 70% at 0% 100%,rgba(${hex2rgb(mix(base,'#000000',.25)).join(',')},.55) 0%,transparent 60%),linear-gradient(160deg,${mix(base,'#FFFFFF',.45)} 0%,${base} 55%,${mix(base,'#000000',.1)} 100%)`;
  return{vars:{'--p':base,'--p-hi':mix(base,'#FFFFFF',.25),'--p-lo':mix(base,'#000000',.18),'--p-rgb':rgb.join(','),
    '--p-ink':ink,'--p-d':pd,'--p-l':pl,'--p-on-dark':ond,'--top-bg':top},themeColor:dark?mix(base,'#000000',.32):base,card};
}
function applyAccent(){
  const root=document.documentElement,mode=resolveTheme(themePref),def=accent===DEFAULT_ACCENT;
  const keys=['--p','--p-hi','--p-lo','--p-rgb','--p-ink','--p-d','--p-l','--p-on-dark','--top-bg'];
  const m=document.querySelector('meta[name="theme-color"]');
  if(def){keys.forEach(k=>root.style.removeProperty(k));if(m)m.setAttribute('content',mode==='dark'?'#4A27A8':'#8B5CF6');return}
  const a=accentVars(accent,mode);
  keys.forEach(k=>root.style.setProperty(k,a.vars[k]));
  if(m)m.setAttribute('content',a.themeColor);
}
function setAccent(hex){
  if(!/^#[0-9a-f]{6}$/i.test(hex))return;
  accent=hex.toUpperCase();lsSet('accent',accent);
  // copia pre-calcolata per lo snippet nel <head> (applica il colore prima del primo paint)
  if(accent===DEFAULT_ACCENT)lsSet('accentVars','');
  else{const L=accentVars(accent,'light'),D=accentVars(accent,'dark');
    lsSet('accentVars',JSON.stringify({light:{v:L.vars,tc:L.themeColor},dark:{v:D.vars,tc:D.themeColor}}));}
  applyAccent();renderAccentUI();haptic(8);
}
function renderAccentUI(){
  const isPreset=ACCENT_PRESETS.includes(accent);
  document.querySelectorAll('.swatch[data-color]').forEach(b=>{
    const on=b.dataset.color===accent;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  const cu=$('swCustom'),ci=$('accentCustom');
  if(cu){cu.classList.toggle('active',!isPreset);cu.style.setProperty('--sw',accent);}
  if(ci&&!isPreset)ci.value=accent.toLowerCase();
}

/* ══════════════════════════════════════
   LANGUAGE
══════════════════════════════════════ */
function setLang(lang, el){
  if(!TRANSLATIONS[lang])return;
  currentLang=lang;
  T=TRANSLATIONS[lang];
  lsSet('lang',lang);
  document.querySelectorAll('.lang-btn').forEach(x=>x.classList.remove('active'));
  if(el) el.classList.add('active');
  applyLang();
  load();
  renderSettings();
}

function applyLang(){
  const s=(id,txt)=>{const el=$(id);if(el)el.textContent=txt};
  const h=(id,html)=>{const el=$(id);if(el)el.innerHTML=html};
  document.documentElement.lang=currentLang;
  document.querySelectorAll('.lang-btn').forEach(x=>x.classList.toggle('active',x.dataset.lang===currentLang));
  // home
  s('lbl-used',T.used); s('lbl-spent',T.spent); s('lbl-remaining',T.remaining);
  s('lbl-income',T.income); s('lbl-balance',T.balance);
  s('lbl-your-money',T.yourMoney); s('lbl-budget',T.monthlyBudget);
  s('lbl-last-expenses',T.lastTx); s('lnk-view-all',T.viewAll);
  // add
  s('lbl-amount',T.amount); s('lbl-category',T.category); s('lbl-description',T.description);
  $('desc').placeholder=T.descPlaceholder;
  s('lbl-recurring-sub',T.recurringSub);
  s('lbl-type-out',T.typeOut); s('lbl-type-in',T.typeIn);
  applyAddType(); // titolo, bottone, ricorrenza e categorie in base a uscita/entrata
  // history / stats / settings titles
  h('lbl-activity-title',esc(T.activityTitle[0])+'<span>'+esc(T.activityTitle[1])+'</span>');
  s('lbl-monthly-trend',T.monthlyTrend); s('lbl-tx-title',T.txTitle);
  s('lbl-st-all',T.balance); s('lbl-st-in',T.income); s('lbl-st-out',T.expenses);
  s('lg-in',T.income); s('lg-out',T.expenses);
  h('lbl-settings-title',esc(T.settingsTitle[0])+'<span>'+esc(T.settingsTitle[1])+'</span>');
  s('lbl-language',T.language);
  s('lbl-appearance',T.appearance);s('lbl-accent',T.accent);s('accent-hint',T.accentHint);
  s('lbl-install-title',T.installTitle);s('lbl-install-sub',T.installSub);s('btn-install',T.installBtn);
  s('theme-lbl-light',T.themeLight); s('theme-lbl-dark',T.themeDark); s('theme-lbl-auto',T.themeAuto);
  s('lbl-monthly-budget',T.monthlyBudget); s('lbl-budget-saved',T.budgetSaved); s('btn-save-budget',T.saveBudget);
  s('lbl-warn-threshold',T.warnThreshold); s('lbl-warn-sub',T.warnSub);
  s('lbl-recurring-expenses',T.recurringTx);
  s('lbl-tutorial-title',T.tutorialTitle);
  s('lbl-delete-sub',T.deleteSubTx);
  h('btn-delete-all','<i class="fas fa-trash-can"></i> '+esc(T.deleteAll));
  // nav
  s('nav-lbl-home',T.navHome); s('nav-lbl-act',T.navAct);
  // sheet
  s('lbl-edit-expense',T.editTx); s('lbl-edit-amount',T.editAmount); s('lbl-edit-desc',T.editDesc);
  s('lbl-delete',T.deleteBtn); s('lbl-save',T.saveBtn);
  // tutorial
  ['s1','s2','s3','s4','c1','c2','c3','c4'].forEach(k=>{
    const K=k[0].toUpperCase()+k.slice(1);
    s('tut-'+k+'-title',T['tut'+K+'Title']); s('tut-'+k+'-desc',T['tut'+K+'Desc']);
  });
  s('tut-safari-tip',T.tutSafariTip); s('tut-chrome-tip',T.tutChromeTip);
  // setup
  s('setup-t1',T.language); s('setup-t2',T.appearance); s('setup-t3',T.monthlyBudget);
  s('setup-th-light',T.themeLight); s('setup-th-dark',T.themeDark); s('setup-th-auto',T.themeAuto);
  s('setup-next1',T.setupNext); s('setup-next2',T.setupNext); s('setup-start',T.setupStart);
  if(typeof renderDisclaimer==='function')renderDisclaimer();
  if(typeof applySetupUI==='function')applySetupUI();
}

/* ══════════════════════════════════════
   STORAGE
══════════════════════════════════════ */
function getExp(key){const v=readJSON('e_'+(key||curKey()),[]);return Array.isArray(v)?v.map(cleanTx).filter(Boolean):[]}
function saveExp(e,key){lsSet('e_'+(key||curKey()),JSON.stringify(e))}
function getBudget(key){return +lsGet('b_'+(key||curKey()))||0}
function getThreshold(){return +lsGet('warnThreshold')||70}
function fmtMoney(n){return '€\u00a0'+(+n||0).toFixed(2).replace('.',',')}
function fmtShort(n){return n>=1000?(n/1000).toFixed(1).replace('.',',')+'k':String(Math.round(n))}
function allKeys(){
  return DB.keys().filter(k=>k.startsWith('e_')).map(k=>k.slice(2)).sort();
}
// Id univoco (timestamp): evita collisioni quando si aggiungono più spese nello stesso millisecondo
function uniqueDate(list){let d=Date.now();const used=new Set(list.map(x=>x.date));while(used.has(d))d++;return d}
function monthLabel(){const n=new Date();return T.months[n.getMonth()]+' '+n.getFullYear()}

/* ══════════════════════════════════════
   NAV
══════════════════════════════════════ */
function show(id,navId){
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  $(id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));
  if(navId)$(navId).classList.add('active');
  window.scrollTo(0,0);
  if(id==='activityPage'){buildMonthTabs();renderActivity();}
  if(id==='settingsPage')renderSettings();
}

function selectCat(el){
  document.querySelectorAll('.cat-btn').forEach(x=>x.classList.remove('selected'));
  el.classList.add('selected');selectedCat=el.dataset.cat;
  const wrap=$('descWrap');
  if(needsDesc(selectedCat)){wrap.classList.add('open');}
  else{wrap.classList.remove('open');$('desc').value='';}
}

function haptic(p){try{if(navigator.vibrate)navigator.vibrate(p||10)}catch(e){}}
function showConfirm(){
  haptic([10,30,10]);
  const ov=$('confirmOverlay'),bb=$('confirmBubble');
  ov.style.display='flex';bb.style.animation='none';void bb.offsetWidth;
  bb.style.animation='pop-confirm .4s cubic-bezier(.4,0,.2,1) forwards';
  setTimeout(()=>ov.style.display='none',900);
}

/* ══════════════════════════════════════
   HOME
══════════════════════════════════════ */
function load(){
  applyRecurring();
  const e=getExp(),b=getBudget(),t=sumAmt(e.filter(x=>!isIn(x))),inc=sumAmt(e.filter(isIn)),net=inc-t;
  const residuo=b-t,pct=b?Math.min(100,t/b*100):0,thr=getThreshold();
  const state=!b?'idle':residuo<=0?'empty':pct>=90?'danger':pct>=thr?'warn':'ok';

  $('homeMonth').textContent=monthLabel();
  $('perc').textContent=pct.toFixed(0)+'%';
  $('spent').textContent=fmtMoney(t);
  $('income').textContent=fmtMoney(inc);
  const bal=$('balance');bal.textContent=fmtSigned(net);bal.className='money-val '+(net<0?'neg':net>0?'pos':'');
  $('remaining').textContent=b?fmtMoney(residuo):'—';
  $('budgetVal').textContent=b?fmtMoney(b):'—';

  const bar=$('heroBar');
  bar.style.width=pct+'%';
  bar.style.background=state==='danger'||state==='empty'?'#F87171':state==='warn'?'#FBBF24':'#fff';

  // insight bar: stato del budget + proiezione di fine mese
  const ins=$('insight');
  ins.className='insight '+(state==='empty'?'danger':state);
  const icon={idle:'fa-wand-magic-sparkles',ok:'fa-circle-check',warn:'fa-triangle-exclamation',danger:'fa-circle-exclamation',empty:'fa-ban'}[state];
  $('insightIcon').className='fas '+icon;
  $('insightTitle').textContent={
    idle:T.setBudget,ok:T.chipOk,warn:T.chipWarn.replace('{pct}',pct.toFixed(0)),danger:T.chipDanger,empty:T.chipEmpty
  }[state];
  const now=new Date(),day=now.getDate(),dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  const sub=$('insightSub');
  if(b&&t>0&&day>1){
    sub.style.display='block';
    sub.textContent=T.projection+': '+fmtMoney(t/day*dim);
  }else{sub.style.display='none';sub.textContent='';}

  const l3=$('last3'),last=e.slice().reverse().slice(0,3);
  l3.innerHTML=last.length?last.map(x=>txRow(x,false)).join(''):`<div class="empty">${esc(T.noTx)}</div>`;
}

function txRow(x,editable){
  const d=new Date(x.date),inc=isIn(x);
  const ds=d.getDate().toString().padStart(2,'0')+'/'+(d.getMonth()+1).toString().padStart(2,'0');
  const sub=(x.desc?esc(x.desc)+' · ':'')+ds;
  const recBadge=x.recurring?`<span class="recurring-badge">${esc(T.recBadge)}</span>`:'';
  const editBtn=editable?`<div class="tx-edit-btn" role="button" tabindex="0" aria-label="${esc(T.editLbl)}" onclick="openSheet(${x.date})"><i class="fas fa-pencil"></i></div>`:'';
  return `<div class="tx-row" data-date="${x.date}">
    <div class="tx-icon ${catClass[x.cat]||'cat-other'}">${catIcons[x.cat]||'📦'}</div>
    <div class="tx-info"><div class="tx-cat">${esc(T.cats[x.cat]||x.cat)}${recBadge}</div><div class="tx-sub">${sub}</div></div>
    <div class="tx-amount${inc?' in':''}">${inc?'+':'−'}${fmtMoney(x.amount)}</div>${editBtn}
  </div>`;
}

/* ══════════════════════════════════════
   MOVIMENTI (storico + statistiche in un'unica pagina)
══════════════════════════════════════ */
function buildMonthTabs(){
  const keys=allKeys();
  if(!keys.includes(curKey()))keys.push(curKey());
  if(!keys.includes(viewingKey))keys.push(viewingKey);
  keys.sort().reverse();
  $('monthsTabs').innerHTML=keys.map(k=>{
    const [y,m]=k.split('-');
    return `<div class="month-tab${k===viewingKey?' active':''}" role="button" tabindex="0" data-key="${k}" onclick="setViewMonth('${k}')">${esc(T.months[+m-1])} ${y}</div>`;
  }).join('');
}
function setViewMonth(key){
  viewingKey=key;catFilter='all';
  const box=$('monthsTabs');
  box.querySelectorAll('.month-tab').forEach(x=>x.classList.toggle('active',x.dataset.key===key));
  const t=box.querySelector('.month-tab.active');
  if(t&&box.scrollTo)box.scrollTo({left:Math.max(0,t.offsetLeft-20),behavior:'smooth'});
  renderActivity();
}
function pickMonth(key){setViewMonth(key);window.scrollTo({top:0,behavior:'smooth'})}
function setTypeFilter(t){typeFilter=t;catFilter='all';haptic(6);renderActivity()}
function toggleCatFilter(c){catFilter=catFilter===c?'all':c;haptic(6);renderActivity()}
function clearCatFilter(){catFilter='all';renderActivity()}

function visibleTx(all){
  let e=typeFilter==='out'?all.filter(x=>!isIn(x)):typeFilter==='in'?all.filter(isIn):all;
  if(catFilter!=='all')e=e.filter(x=>x.cat===catFilter);
  return e;
}

function renderActivity(){
  const all=getExp(viewingKey);
  const inc=sumAmt(all.filter(isIn)),out=sumAmt(all.filter(x=>!isIn(x))),net=inc-out;
  // riepilogo del mese: serve anche da filtro per tipo
  const nt=$('stNet');nt.textContent=fmtSigned(net);nt.className='st-val '+(net<0?'neg':net>0?'pos':'');
  $('stIn').textContent=fmtMoney(inc);
  $('stOut').textContent=fmtMoney(out);
  document.querySelectorAll('.stat-tab').forEach(b=>{
    const on=b.dataset.type===typeFilter;
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  renderBreakdown(all,inc,out);
  // elenco movimenti (filtrato per tipo e categoria)
  const e=visibleTx(all),hl=$('historyList');
  hl.innerHTML=e.length
    ?e.slice().reverse().map(x=>txRow(x,viewingKey===curKey())).join('')
    :`<div class="empty">${esc(T.noTxHist)}</div>`;
  const cc=$('clearCat');
  if(catFilter!=='all'){cc.style.display='';cc.textContent=(catIcons[catFilter]||'')+' '+(T.cats[catFilter]||catFilter)+'  ✕';}
  else cc.style.display='none';
  renderTrend();
}

// sostituite da features.js (calendario e mesi passati)
function renderBreakdown(){}
function renderTrend(){}

/* ══════════════════════════════════════
   ADD
══════════════════════════════════════ */
function buildCatGrid(){
  const keys=addType==='in'?INCOME_KEYS:EXPENSE_KEYS;
  $('catGrid').innerHTML=keys.map(k=>`<div class="cat-btn${k===selectedCat?' selected':''}" data-cat="${k}" onclick="selectCat(this)" role="button" tabindex="0"><span class="cat-icon">${catIcons[k]}</span><span class="cat-lbl">${esc(T.cats[k]||k)}</span></div>`).join('');
  $('descWrap').classList.toggle('open',needsDesc(selectedCat));
}
function applyAddType(){
  const inc=addType==='in';
  $('add').classList.toggle('is-in',inc);
  document.querySelectorAll('.type-btn').forEach(b=>{
    const on=b.dataset.type===addType;
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  const tt=inc?T.addTitleIn:T.addTitle;
  $('lbl-add-title').innerHTML=esc(tt[0])+'<span>'+esc(tt[1])+'</span>';
  $('btn-add-expense').textContent=inc?T.addBtnIn:T.addBtn;
  $('lbl-recurring').textContent=inc?T.recurringIn:T.recurring;
  buildCatGrid();
}
function setAddType(t){
  if(t===addType)return;
  addType=t;selectedCat=t==='in'?'Salary':'Groceries';
  $('desc').value='';haptic(6);
  applyAddType();
}
function addTransaction(){
  const v=clampMoney($('amount').value);
  if(isNaN(v)||v<=0)return;
  applyRecurring(); // prima le ricorrenti già salvate, così la nuova non viene duplicata
  const type=addType;
  const description=needsDesc(selectedCat)?$('desc').value.trim():'';
  const isRec=$('recurring').checked;
  const e=getExp();
  e.push({amount:v,cat:selectedCat,date:uniqueDate(e),desc:description,recurring:isRec,type});
  saveExp(e);
  if(isRec){const recs=getRecurring();recs.push({amount:v,cat:selectedCat,desc:description,type});lsSet('recurring',JSON.stringify(recs));
    lsSet('rec_applied_'+curKey(),'1'); // questo movimento è già nel mese corrente: non va riapplicato
  }
  $('amount').value='';$('desc').value='';
  $('recurring').checked=false;
  addType='out';selectedCat='Groceries';applyAddType();
  showConfirm();show('home','nav-home');load();refreshActivityIfVisible();
}

function applyRecurring(){
  if(lsGet('rec_applied_'+curKey()))return;
  const recs=getRecurring();if(!recs.length)return;
  const e=getExp();
  recs.forEach(r=>e.push({amount:r.amount,cat:r.cat,date:uniqueDate(e),desc:r.desc||'',recurring:true,type:r.type==='in'?'in':'out'}));
  saveExp(e);lsSet('rec_applied_'+curKey(),'1');
}

function saveBudget(){
  const v=clampMoney($('budget').value);
  if(!isNaN(v))lsSet('b_'+curKey(),v);
  haptic(10);load();
  const saved=$('budgetSaved');
  if(saved){saved.style.display='block';setTimeout(()=>saved.style.display='none',2000);}
}

function resetAll(){
  if(!confirm(T.confirmDeleteAll))return;
  // cancella i dati, ma conserva le preferenze (lingua e tema)
  const keep=new Set(['lang','theme','accent','accentVars']);   // setupDone non si conserva: dopo il reset riparte il benvenuto
  DB.keys().filter(k=>!keep.has(k)).forEach(k=>DB.remove(k));
  DB.flush().then(()=>location.reload());   // ricarica solo a cancellazione completata
}

/* ══════════════════════════════════════
   SETTINGS
══════════════════════════════════════ */
function renderSettings(){
  const thr=getThreshold();
  $('thresholdSlider').value=thr;paintSlider();
  $('thresholdDisplay').textContent=thr+'%';
  const b=getBudget();$('budget').value=b||'';
  document.querySelectorAll('.lang-btn').forEach(x=>x.classList.toggle('active',x.dataset.lang===currentLang));
  renderThemeButtons();renderAccentUI();
  const recs=getRecurring();
  const rl=$('recurringList');
  if(!recs.length){rl.innerHTML=`<div class="empty">${esc(T.noRecurringTx)}</div>`;}
  else{rl.innerHTML=recs.map((r,i)=>`
    <div class="tx-row">
      <div class="tx-icon ${catClass[r.cat]||'cat-other'}">${catIcons[r.cat]||'📦'}</div>
      <div class="tx-info"><div class="tx-cat">${esc(T.cats[r.cat]||r.cat)}</div><div class="tx-sub">${esc(r.desc||T.recBadge)}</div></div>
      <div class="tx-amount${r.type==='in'?' in':''}">${r.type==='in'?'+':'−'}${fmtMoney(r.amount)}</div>
      <div class="tx-edit-btn del" role="button" tabindex="0" aria-label="${esc(T.deleteBtn)}" onclick="deleteRecurring(${i})"><i class="fas fa-xmark"></i></div>
    </div>`).join('');}
  setTimeout(()=>animateTutSteps(document.querySelector('.tut-tab.active')&&document.querySelector('.tut-tab.active').textContent.includes('Chrome')?'tut-chrome-steps':'tut-safari-steps'),100);
}

function paintSlider(){const s=$('thresholdSlider');s.style.setProperty('--fill',((s.value-s.min)/(s.max-s.min)*100)+'%')}
function updateThreshold(v){lsSet('warnThreshold',v);paintSlider();$('thresholdDisplay').textContent=v+'%';load();}
function deleteRecurring(i){const recs=getRecurring();recs.splice(i,1);lsSet('recurring',JSON.stringify(recs));renderSettings();}

/* ══════════════════════════════════════
   SHEET
══════════════════════════════════════ */
function openSheet(date){
  const e=getExp(viewingKey),item=e.find(x=>x.date===date);if(!item)return;
  editingDate=date;$('editAmount').value=item.amount;
  const dg=$('editDescGroup'),ed=$('editDesc');
  if(needsDesc(item.cat)){dg.style.display='block';ed.value=item.desc||'';}else{dg.style.display='none';ed.value='';}
  $('sheetOverlay').classList.add('open');$('sheet').classList.add('open');haptic(8);
}
function closeSheet(){$('sheetOverlay').classList.remove('open');$('sheet').classList.remove('open');editingDate=null;}
function saveEdit(){
  const v=clampMoney($('editAmount').value);if(isNaN(v)||v<=0)return;
  const e=getExp(viewingKey),idx=e.findIndex(x=>x.date===editingDate);if(idx===-1)return;
  e[idx].amount=v;if(needsDesc(e[idx].cat))e[idx].desc=$('editDesc').value.trim();
  saveExp(e,viewingKey);closeSheet();haptic(10);renderActivity();load();
}
function deleteExpense(){
  if(!confirm(T.confirmDeleteTx))return;
  saveExp(getExp(viewingKey).filter(x=>x.date!==editingDate),viewingKey);
  closeSheet();haptic([20,50,20]);renderActivity();load();
}
function refreshActivityIfVisible(){
  const el=$('activityPage');
  if(el&&el.classList.contains('active'))renderActivity();
}

/* ══════════════════════════════════════
   EXPORT
══════════════════════════════════════ */
function csvCell(v){
  let s=String(v==null?'':v);
  if(/^[=+\-@\t\r]/.test(s))s="'"+s; // evita l'esecuzione di formule in Excel/Sheets
  return '"'+s.replace(/"/g,'""')+'"';
}
function exportCSV(){
  const keys=allKeys();
  if(!keys.some(k=>getExp(k).length)){alert(T.noExportTx);return;}
  let csv=T.csvHeadersTx+'\n';
  keys.forEach(k=>{getExp(k).forEach(x=>{
    const d=new Date(x.date),ds=d.getDate().toString().padStart(2,'0')+'/'+(d.getMonth()+1).toString().padStart(2,'0')+'/'+d.getFullYear();
    csv+=[ds,csvCell(T.cats[x.cat]||x.cat),x.amount.toFixed(2),csvCell(x.desc),x.recurring?T.csvYes:T.csvNo,csvCell(isIn(x)?T.csvIn:T.csvOut)].join(',')+'\n';
  });});
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}); // BOM: Excel legge bene accenti e €
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='moneyflow_export.csv';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);haptic(15);
}

/* ══════════════════════════════════════
   TUTORIAL
══════════════════════════════════════ */
function switchTutTab(tab,el){
  document.querySelectorAll('.tut-tab').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.tut-panel').forEach(x=>x.classList.remove('active'));
  el.classList.add('active');$('tut-'+tab).classList.add('active');
  animateTutSteps('tut-'+tab+'-steps');
}
function animateTutSteps(id){
  const steps=document.querySelectorAll('#'+id+' .tut-step');
  steps.forEach(s=>s.classList.remove('visible'));
  steps.forEach((s,i)=>setTimeout(()=>s.classList.add('visible'),i*130));
}


/* ══════════════════════════════════════
   COMPORTAMENTO "DA APP"
══════════════════════════════════════ */
// lo zoom con due dita resta attivo (accessibilità): niente blocchi sui gesti
document.addEventListener('contextmenu',e=>{if(matchMedia('(pointer: coarse)').matches&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))e.preventDefault()});

/* ══════════════════════════════════════
   PWA: service worker + pulsante "Installa"
══════════════════════════════════════ */
let deferredInstall=null;
function showInstall(on){const c=$('installCard');if(c)c.style.display=on?'block':'none'}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;showInstall(true)});
window.addEventListener('appinstalled',()=>{deferredInstall=null;showInstall(false)});
async function installApp(){
  if(!deferredInstall)return;
  deferredInstall.prompt();
  try{await deferredInstall.userChoice}catch(e){}
  deferredInstall=null;showInstall(false);
}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
}

/* ══════════════════════════════════════
   ACCESSIBILITY + INIT
══════════════════════════════════════ */
// gli elementi con role="button" rispondono anche a Invio / Spazio
document.addEventListener('keydown',ev=>{
  if((ev.key==='Enter'||ev.key===' ')&&ev.target&&ev.target.getAttribute&&ev.target.getAttribute('role')==='button'){
    ev.preventDefault();ev.target.click();
  }
});
// app lasciata aperta (PWA): al ritorno aggiorna dati e applica le ricorrenti di un eventuale nuovo mese
document.addEventListener('visibilitychange',()=>{if(!document.hidden)DB.refresh().then(load);});

/* Disclaimer iniziale (setup) */
const DISCLAIMER = {
 "it": {
  "btn": "Accetto e continuo",
  "title": "Disclaimer – MoneyFlow",
  "intro": "MoneyFlow è uno strumento progettato esclusivamente per la gestione e il monitoraggio personale delle finanze.",
  "s": [
   [
    "Nessuna consulenza finanziaria",
    "MoneyFlow non fornisce:",
    [
     "Consulenza finanziaria.",
     "Consulenza sugli investimenti.",
     "Raccomandazioni di acquisto o vendita di strumenti finanziari.",
     "Servizi bancari o di pagamento.",
     "Consulenza fiscale o legale."
    ],
    "Le informazioni e le statistiche visualizzate hanno esclusivamente finalità informative e organizzative."
   ],
   [
    "Accuratezza dei dati",
    "L'utente è responsabile della correttezza delle informazioni inserite.",
    [],
    "Il gestore non garantisce l'assenza di errori nei calcoli, nelle statistiche o nelle visualizzazioni."
   ],
   [
    "Perdita dei dati",
    "I dati vengono conservati localmente sul dispositivo.",
    [],
    "La cancellazione della memoria del browser, la disinstallazione del browser, il ripristino del dispositivo o altri eventi tecnici potrebbero comportare la perdita dei dati. Si consiglia di effettuare periodicamente copie di backup, se la funzionalità è disponibile."
   ],
   [
    "Limitazione di responsabilità",
    "Il gestore non è responsabile per eventuali perdite di dati o danni derivanti da un utilizzo improprio del servizio, da malfunzionamenti del dispositivo o da eventi esterni non direttamente controllabili.",
    [],
    "L'applicazione viene fornita senza garanzie di disponibilità o accuratezza assoluta, nei limiti consentiti dalla legge applicabile."
   ]
  ]
 },
 "en": {
  "btn": "Accept and continue",
  "title": "Disclaimer – MoneyFlow",
  "intro": "MoneyFlow is a tool designed exclusively for personal finance management and tracking.",
  "s": [
   [
    "No financial advice",
    "MoneyFlow does not provide:",
    [
     "Financial advice.",
     "Investment advice.",
     "Recommendations to buy or sell financial instruments.",
     "Banking or payment services.",
     "Tax or legal advice."
    ],
    "The information and statistics shown are for informational and organizational purposes only."
   ],
   [
    "Data accuracy",
    "The user is responsible for the accuracy of the information entered.",
    [],
    "The operator does not guarantee the absence of errors in calculations, statistics or displayed data."
   ],
   [
    "Data loss",
    "Data is stored locally on your device.",
    [],
    "Clearing the browser storage, uninstalling the browser, resetting the device or other technical events may result in data loss. We recommend making regular backups, where the feature is available."
   ],
   [
    "Limitation of liability",
    "The operator is not liable for any data loss or damage resulting from improper use of the service, device malfunctions or external events beyond its direct control.",
    [],
    "The app is provided without any guarantee of availability or absolute accuracy, to the extent permitted by applicable law."
   ]
  ]
 },
 "es": {
  "btn": "Acepto y continuar",
  "title": "Aviso legal – MoneyFlow",
  "intro": "MoneyFlow es una herramienta diseñada exclusivamente para la gestión y el seguimiento personal de las finanzas.",
  "s": [
   [
    "Sin asesoramiento financiero",
    "MoneyFlow no ofrece:",
    [
     "Asesoramiento financiero.",
     "Asesoramiento de inversión.",
     "Recomendaciones de compra o venta de instrumentos financieros.",
     "Servicios bancarios o de pago.",
     "Asesoramiento fiscal o legal."
    ],
    "La información y las estadísticas mostradas tienen únicamente fines informativos y organizativos."
   ],
   [
    "Exactitud de los datos",
    "El usuario es responsable de la exactitud de la información introducida.",
    [],
    "El gestor no garantiza la ausencia de errores en los cálculos, las estadísticas o las visualizaciones."
   ],
   [
    "Pérdida de datos",
    "Los datos se guardan localmente en el dispositivo.",
    [],
    "Borrar la memoria del navegador, desinstalarlo, restablecer el dispositivo u otros eventos técnicos pueden provocar la pérdida de los datos. Se recomienda hacer copias de seguridad periódicas, si la función está disponible."
   ],
   [
    "Limitación de responsabilidad",
    "El gestor no es responsable de pérdidas de datos o daños derivados de un uso indebido del servicio, de fallos del dispositivo o de eventos externos fuera de su control directo.",
    [],
    "La aplicación se ofrece sin garantías de disponibilidad ni de exactitud absoluta, dentro de los límites permitidos por la ley aplicable."
   ]
  ]
 },
 "fr": {
  "btn": "J'accepte et je continue",
  "title": "Avertissement – MoneyFlow",
  "intro": "MoneyFlow est un outil conçu exclusivement pour la gestion et le suivi personnel des finances.",
  "s": [
   [
    "Aucun conseil financier",
    "MoneyFlow ne fournit pas :",
    [
     "De conseil financier.",
     "De conseil en investissement.",
     "De recommandations d'achat ou de vente d'instruments financiers.",
     "De services bancaires ou de paiement.",
     "De conseil fiscal ou juridique."
    ],
    "Les informations et statistiques affichées ont uniquement une finalité informative et organisationnelle."
   ],
   [
    "Exactitude des données",
    "L'utilisateur est responsable de l'exactitude des informations saisies.",
    [],
    "Le gestionnaire ne garantit pas l'absence d'erreurs dans les calculs, les statistiques ou les affichages."
   ],
   [
    "Perte de données",
    "Les données sont conservées localement sur l'appareil.",
    [],
    "L'effacement de la mémoire du navigateur, sa désinstallation, la réinitialisation de l'appareil ou d'autres événements techniques peuvent entraîner la perte des données. Il est conseillé d'effectuer des sauvegardes régulières, si la fonction est disponible."
   ],
   [
    "Limitation de responsabilité",
    "Le gestionnaire n'est pas responsable des pertes de données ou dommages résultant d'une mauvaise utilisation du service, de dysfonctionnements de l'appareil ou d'événements extérieurs hors de son contrôle direct.",
    [],
    "L'application est fournie sans garantie de disponibilité ni d'exactitude absolue, dans les limites autorisées par la loi applicable."
   ]
  ]
 },
 "de": {
  "btn": "Akzeptieren und weiter",
  "title": "Haftungsausschluss – MoneyFlow",
  "intro": "MoneyFlow ist ein Werkzeug, das ausschließlich für die persönliche Verwaltung und Überwachung der Finanzen entwickelt wurde.",
  "s": [
   [
    "Keine Finanzberatung",
    "MoneyFlow bietet keine:",
    [
     "Finanzberatung.",
     "Anlageberatung.",
     "Kauf- oder Verkaufsempfehlungen für Finanzinstrumente.",
     "Bank- oder Zahlungsdienste.",
     "Steuer- oder Rechtsberatung."
    ],
    "Die angezeigten Informationen und Statistiken dienen ausschließlich Informations- und Organisationszwecken."
   ],
   [
    "Richtigkeit der Daten",
    "Der Nutzer ist für die Richtigkeit der eingegebenen Informationen verantwortlich.",
    [],
    "Der Betreiber übernimmt keine Gewähr für die Fehlerfreiheit von Berechnungen, Statistiken oder Darstellungen."
   ],
   [
    "Datenverlust",
    "Die Daten werden lokal auf dem Gerät gespeichert.",
    [],
    "Das Löschen des Browser-Speichers, die Deinstallation des Browsers, das Zurücksetzen des Geräts oder andere technische Ereignisse können zu Datenverlust führen. Es wird empfohlen, regelmäßig Backups zu erstellen, sofern die Funktion verfügbar ist."
   ],
   [
    "Haftungsbeschränkung",
    "Der Betreiber haftet nicht für Datenverlust oder Schäden infolge unsachgemäßer Nutzung des Dienstes, Gerätefehlfunktionen oder externer Ereignisse außerhalb seiner direkten Kontrolle.",
    [],
    "Die App wird ohne Gewähr für Verfügbarkeit oder absolute Genauigkeit bereitgestellt, soweit nach geltendem Recht zulässig."
   ]
  ]
 },
 "pt": {
  "btn": "Aceito e continuo",
  "title": "Aviso legal – MoneyFlow",
  "intro": "O MoneyFlow é uma ferramenta projetada exclusivamente para a gestão e o acompanhamento pessoal das finanças.",
  "s": [
   [
    "Sem consultoria financeira",
    "O MoneyFlow não fornece:",
    [
     "Consultoria financeira.",
     "Consultoria de investimentos.",
     "Recomendações de compra ou venda de instrumentos financeiros.",
     "Serviços bancários ou de pagamento.",
     "Consultoria fiscal ou jurídica."
    ],
    "As informações e estatísticas exibidas têm apenas finalidade informativa e organizacional."
   ],
   [
    "Precisão dos dados",
    "O usuário é responsável pela correção das informações inseridas.",
    [],
    "O gestor não garante a ausência de erros nos cálculos, nas estatísticas ou nas visualizações."
   ],
   [
    "Perda de dados",
    "Os dados são armazenados localmente no dispositivo.",
    [],
    "Limpar a memória do navegador, desinstalá-lo, restaurar o dispositivo ou outros eventos técnicos podem causar perda de dados. Recomenda-se fazer backups periodicamente, se a função estiver disponível."
   ],
   [
    "Limitação de responsabilidade",
    "O gestor não se responsabiliza por perdas de dados ou danos decorrentes de uso indevido do serviço, de falhas do dispositivo ou de eventos externos fora de seu controle direto.",
    [],
    "O aplicativo é fornecido sem garantias de disponibilidade ou precisão absoluta, nos limites permitidos pela lei aplicável."
   ]
  ]
 }
};
const PRIVACY = {
 "it": [
  "Privacy, cookie e archiviazione locale",
  "MoneyFlow non usa cookie, non richiede un account e non invia i tuoi dati a nessun server.",
  [
   "Movimenti, budget e preferenze sono salvati solo sul tuo dispositivo, nella memoria locale del browser (IndexedDB e localStorage), necessaria al funzionamento dell'app.",
   "Nessun cookie, analytics, pubblicità o servizio di terze parti: font e icone sono inclusi nell'app.",
   "Per questo non serve alcun consenso. Puoi cancellare tutto in qualsiasi momento da Impostazioni."
  ],
  "Come ogni sito web, il server che ospita l'app può registrare il tuo indirizzo IP nei log tecnici. Il backup e il file CSV che esporti contengono dati finanziari non cifrati: conservali con cura."
 ],
 "en": [
  "Privacy, cookies and local storage",
  "MoneyFlow does not use cookies, does not require an account and does not send your data to any server.",
  [
   "Transactions, budgets and preferences are saved only on your device, in the browser's local storage (IndexedDB and localStorage), which the app needs in order to work.",
   "No cookies, analytics, ads or third-party services: fonts and icons are bundled with the app.",
   "For this reason no consent is needed. You can delete everything at any time from Settings."
  ],
  "Like any website, the server hosting the app may record your IP address in technical logs. The backup and CSV files you export contain unencrypted financial data: keep them safe."
 ],
 "es": [
  "Privacidad, cookies y almacenamiento local",
  "MoneyFlow no usa cookies, no requiere cuenta y no envía tus datos a ningún servidor.",
  [
   "Los movimientos, presupuestos y preferencias se guardan solo en tu dispositivo, en el almacenamiento local del navegador (IndexedDB y localStorage), necesario para que la app funcione.",
   "Sin cookies, analíticas, publicidad ni servicios de terceros: las fuentes y los iconos van incluidos en la app.",
   "Por eso no se necesita consentimiento. Puedes borrarlo todo en cualquier momento desde Ajustes."
  ],
  "Como cualquier sitio web, el servidor que aloja la app puede registrar tu dirección IP en sus registros técnicos. La copia de seguridad y el CSV que exportas contienen datos financieros sin cifrar: guárdalos con cuidado."
 ],
 "fr": [
  "Confidentialité, cookies et stockage local",
  "MoneyFlow n'utilise pas de cookies, ne demande pas de compte et n'envoie vos données à aucun serveur.",
  [
   "Les opérations, budgets et préférences sont enregistrés uniquement sur votre appareil, dans le stockage local du navigateur (IndexedDB et localStorage), nécessaire au fonctionnement de l'app.",
   "Aucun cookie, outil d'analyse, publicité ou service tiers : les polices et les icônes sont incluses dans l'app.",
   "Aucun consentement n'est donc nécessaire. Vous pouvez tout supprimer à tout moment depuis les Réglages."
  ],
  "Comme tout site web, le serveur qui héberge l'app peut enregistrer votre adresse IP dans ses journaux techniques. La sauvegarde et le fichier CSV exportés contiennent des données financières non chiffrées : conservez-les avec soin."
 ],
 "de": [
  "Datenschutz, Cookies und lokaler Speicher",
  "MoneyFlow verwendet keine Cookies, benötigt kein Konto und sendet deine Daten an keinen Server.",
  [
   "Buchungen, Budgets und Einstellungen werden nur auf deinem Gerät im lokalen Speicher des Browsers (IndexedDB und localStorage) gespeichert, den die App zum Funktionieren braucht.",
   "Keine Cookies, Analysen, Werbung oder Drittanbieter-Dienste: Schriften und Symbole sind in der App enthalten.",
   "Daher ist keine Einwilligung nötig. Du kannst jederzeit alles in den Einstellungen löschen."
  ],
  "Wie jede Website kann der Server, der die App hostet, deine IP-Adresse in technischen Protokollen speichern. Die exportierte Sicherung und die CSV-Datei enthalten unverschlüsselte Finanzdaten: bewahre sie sorgfältig auf."
 ],
 "pt": [
  "Privacidade, cookies e armazenamento local",
  "O MoneyFlow não usa cookies, não exige conta e não envia seus dados a nenhum servidor.",
  [
   "Movimentos, orçamentos e preferências ficam salvos apenas no seu dispositivo, no armazenamento local do navegador (IndexedDB e localStorage), necessário para o funcionamento do app.",
   "Sem cookies, análises, anúncios ou serviços de terceiros: fontes e ícones estão incluídos no app.",
   "Por isso não é necessário consentimento. Você pode apagar tudo a qualquer momento em Configurações."
  ],
  "Como qualquer site, o servidor que hospeda o app pode registrar seu endereço IP em logs técnicos. O backup e o CSV exportados contêm dados financeiros sem criptografia: guarde-os com cuidado."
 ]
};
const DISC_UI = {
  it:{t:'Disclaimer',s:"Policy e avvertenze sull'uso dell'app",r:'Leggi',c:'Chiudi'},
  en:{t:'Disclaimer',s:'Policy and notes on using the app',r:'Read',c:'Close'},
  es:{t:'Aviso legal',s:'Política y advertencias sobre el uso de la app',r:'Leer',c:'Cerrar'},
  fr:{t:'Avertissement',s:"Politique et mises en garde sur l'utilisation de l'app",r:'Lire',c:'Fermer'},
  de:{t:'Haftungsausschluss',s:'Richtlinien und Hinweise zur Nutzung der App',r:'Lesen',c:'Schließen'},
  pt:{t:'Aviso legal',s:'Política e avisos sobre o uso do app',r:'Ler',c:'Fechar'}
};
function openDisclaimer(){renderDisclaimer();const b=$('discSheetBody');if(b)b.scrollTop=0;$('discOverlay').classList.add('open');$('discSheet').classList.add('open');haptic(8);}
function closeDisclaimer(){$('discOverlay').classList.remove('open');$('discSheet').classList.remove('open');}
function renderDisclaimer(){
  const d=DISCLAIMER[currentLang]||DISCLAIMER.en;
  const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  let html='<p>'+esc(d.intro)+'</p>';
  d.s.concat([PRIVACY[currentLang]||PRIVACY.en]).forEach(([title,lead,items,tail])=>{
    html+='<h4>'+esc(title)+'</h4><p>'+esc(lead)+'</p>';
    if(items.length)html+='<ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
    if(tail)html+='<p>'+esc(tail)+'</p>';
  });
  const box=$('setup-disc'); if(box)box.innerHTML=html;
  const sb=$('discSheetBody'); if(sb)sb.innerHTML=html;
  const st=$('discSheetTitle'); if(st)st.textContent=d.title;
  const L=DISC_UI[currentLang]||DISC_UI.en;
  const set=(id,x)=>{const e=$(id);if(e)e.textContent=x};
  set('lbl-disc-title',L.t); set('lbl-disc-sub',L.s); set('btn-disc-read',L.r); set('discSheetClose',L.c);
  const t=$('setup-tD'); if(t)t.textContent=d.title;
  const b=$('setup-nextD'); if(b)b.textContent=d.btn;
}
/* Schermata di benvenuto (setup) */
const SETUP_UI = {
 "it": {
  "tag": "Le tue finanze, sotto controllo",
  "t1": "Benvenuto",
  "s1": "Scegli la lingua per iniziare",
  "tD": "Prima di iniziare",
  "sD": "Come funziona e cosa sapere sull'app",
  "h1t": "Registra entrate e uscite",
  "h1s": "Aggiungi ogni movimento in pochi tocchi",
  "h2t": "Resta nel budget",
  "h2s": "Vedi quanto ti resta ogni mese e ricevi avvisi",
  "h3t": "Privacy prima di tutto",
  "h3s": "I tuoi dati restano sul tuo dispositivo · nessun cookie, nessun account",
  "tA": "Personalizza",
  "sA": "Scegli l'aspetto dell'app",
  "tB": "Budget mensile",
  "sB": "Quanto prevedi di spendere ogni mese?",
  "hint": "Potrai cambiarlo quando vuoi da Impostazioni",
  "skip": "Salta per ora",
  "back": "Indietro"
 },
 "en": {
  "tag": "Your money, under control",
  "t1": "Welcome",
  "s1": "Choose your language to get started",
  "tD": "Before you start",
  "sD": "How it works and what to know about the app",
  "h1t": "Track income and expenses",
  "h1s": "Add every transaction in a few taps",
  "h2t": "Stay within budget",
  "h2s": "See what is left each month and get alerts",
  "h3t": "Private by design",
  "h3s": "Your data stays on your device · no cookies, no account",
  "tA": "Make it yours",
  "sA": "Choose how the app looks",
  "tB": "Monthly budget",
  "sB": "How much do you plan to spend each month?",
  "hint": "You can change it anytime in Settings",
  "skip": "Skip for now",
  "back": "Back"
 },
 "es": {
  "tag": "Tu dinero, bajo control",
  "t1": "Bienvenido",
  "s1": "Elige tu idioma para empezar",
  "tD": "Antes de empezar",
  "sD": "Cómo funciona y qué debes saber de la app",
  "h1t": "Registra ingresos y gastos",
  "h1s": "Añade cada movimiento en pocos toques",
  "h2t": "Mantente dentro del presupuesto",
  "h2s": "Mira cuánto te queda cada mes y recibe avisos",
  "h3t": "Privacidad ante todo",
  "h3s": "Tus datos se quedan en tu dispositivo · sin cookies ni cuenta",
  "tA": "Personalízala",
  "sA": "Elige el aspecto de la app",
  "tB": "Presupuesto mensual",
  "sB": "¿Cuánto planeas gastar cada mes?",
  "hint": "Podrás cambiarlo cuando quieras en Ajustes",
  "skip": "Omitir por ahora",
  "back": "Atrás"
 },
 "fr": {
  "tag": "Votre argent, sous contrôle",
  "t1": "Bienvenue",
  "s1": "Choisissez votre langue pour commencer",
  "tD": "Avant de commencer",
  "sD": "Comment ça marche et ce qu'il faut savoir sur l'app",
  "h1t": "Suivez revenus et dépenses",
  "h1s": "Ajoutez chaque opération en quelques gestes",
  "h2t": "Respectez votre budget",
  "h2s": "Voyez ce qu'il vous reste chaque mois et recevez des alertes",
  "h3t": "La confidentialité avant tout",
  "h3s": "Vos données restent sur votre appareil · aucun cookie, aucun compte",
  "tA": "Personnalisez",
  "sA": "Choisissez l'apparence de l'app",
  "tB": "Budget mensuel",
  "sB": "Combien prévoyez-vous de dépenser chaque mois ?",
  "hint": "Modifiable à tout moment dans Paramètres",
  "skip": "Passer pour l'instant",
  "back": "Retour"
 },
 "de": {
  "tag": "Dein Geld im Griff",
  "t1": "Willkommen",
  "s1": "Wähle deine Sprache, um zu starten",
  "tD": "Bevor es losgeht",
  "sD": "So funktioniert es und was du wissen solltest",
  "h1t": "Einnahmen und Ausgaben erfassen",
  "h1s": "Jede Buchung mit wenigen Taps hinzufügen",
  "h2t": "Im Budget bleiben",
  "h2s": "Sieh jeden Monat, was übrig ist, und erhalte Hinweise",
  "h3t": "Datenschutz zuerst",
  "h3s": "Deine Daten bleiben auf deinem Gerät · keine Cookies, kein Konto",
  "tA": "Passe es an",
  "sA": "Wähle das Aussehen der App",
  "tB": "Monatsbudget",
  "sB": "Wie viel möchtest du pro Monat ausgeben?",
  "hint": "Jederzeit in den Einstellungen änderbar",
  "skip": "Vorerst überspringen",
  "back": "Zurück"
 },
 "pt": {
  "tag": "Seu dinheiro, sob controle",
  "t1": "Bem-vindo",
  "s1": "Escolha o idioma para começar",
  "tD": "Antes de começar",
  "sD": "Como funciona e o que saber sobre o app",
  "h1t": "Registre receitas e despesas",
  "h1s": "Adicione cada movimento em poucos toques",
  "h2t": "Fique dentro do orçamento",
  "h2s": "Veja quanto sobra a cada mês e receba avisos",
  "h3t": "Privacidade em primeiro lugar",
  "h3s": "Seus dados ficam no seu dispositivo · sem cookies nem conta",
  "tA": "Personalize",
  "sA": "Escolha a aparência do app",
  "tB": "Orçamento mensal",
  "sB": "Quanto você pretende gastar por mês?",
  "hint": "Você pode mudar quando quiser em Configurações",
  "skip": "Pular por enquanto",
  "back": "Voltar"
 }
};
function applySetupUI(){
  const u=SETUP_UI[currentLang]||SETUP_UI.en;
  const s=(id,x)=>{const e=$(id);if(e)e.textContent=x};
  s('ob-tag',u.tag);s('setup-t1',u.t1);s('setup-sub1',u.s1);
  s('setup-tH',u.tD);s('setup-subD',u.sD);
  s('setup-t2',u.tA);s('setup-sub2',u.sA);s('setup-t3',u.tB);s('setup-sub3',u.sB);
  [1,2,3].forEach(n=>{s('ob-how'+n+'t',u['h'+n+'t']);s('ob-how'+n+'s',u['h'+n+'s']);});
  s('setup-bhint',u.hint);s('setup-skip',u.skip);
  const b=$('setup-back');if(b)b.setAttribute('aria-label',u.back);
}
const SETUP_ORDER=[1,'D',2,3];
let setupCur=1;
function setupGo(n){
  setupCur=n;
  const idx=SETUP_ORDER.indexOf(n);
  SETUP_ORDER.forEach(i=>{$('setup-s'+i).style.display=i===n?'':'none';});
  const cur=$('setup-s'+n);cur.classList.remove('in');void cur.offsetWidth;cur.classList.add('in');
  document.querySelectorAll('#obDots i').forEach((d,k)=>d.classList.toggle('on',k<=idx));
  const bk=$('setup-back');if(bk)bk.style.visibility=idx>0?'visible':'hidden';
  $('setupPage').classList.toggle('ob-compact',idx>0);
  if(n==='D'){renderDisclaimer();const c=$('setup-disc');if(c)c.scrollTop=0;}
  window.scrollTo(0,0);haptic(8);
}
function setupBack(){const i=SETUP_ORDER.indexOf(setupCur);if(i>0)setupGo(SETUP_ORDER[i-1]);}
function setupChips(){
  const v=parseFloat($('setupBudget').value);
  document.querySelectorAll('#obChips .ob-chip').forEach(c=>c.classList.toggle('on',parseFloat(c.textContent.replace(/[^\d.]/g,''))===v));
}
function setupPick(n){$('setupBudget').value=n;setupChips();haptic(8);}
function finishSetup(skip){
  const v=skip===true?NaN:clampMoney($('setupBudget').value);
  if(!isNaN(v))lsSet('b_'+curKey(),v);   // vuoto = nessun budget, si imposta dopo da Impostazioni
  lsSet('setupDone','1');
  document.body.classList.remove('setup');
  show('home','nav-home');load();
}

/* ══════════════════════════════════════
   LINK DIRETTO PER LE AUTOMAZIONI
   #/aggiungispesa/IMPORTO/ESERCENTE[/CATEGORIA]
   #/aggiungientrata/IMPORTO/DESCRIZIONE[/CATEGORIA]
   Il testo dopo # non viene mai inviato al server.
══════════════════════════════════════ */
const DL_OUT={groceries:'Groceries',spesa:'Groceries',transport:'Transport',trasporti:'Transport',home:'Home',casa:'Home',fun:'Fun',svago:'Fun',other:'Other',altro:'Other'};
const DL_IN={salary:'Salary',stipendio:'Salary',extra:'Extra',gift:'Gift',regalo:'Gift',refund:'Refund',rimborso:'Refund',other:'OtherIn',altro:'OtherIn'};
// Apple non passa la categoria di Wallet alle automazioni (solo carta, esercente, importo, nome): la si deduce dal nome dell'esercente
const DL_GUESS=[
 ['Groceries',/esselunga|\bcoop\b|conad|carrefour|lidl|eurospin|\bmd\b|\bpam\b|penny|\baldi\b|despar|famila|bennet|tigros|panorama|naturasi|supermerc|ipercoop|iper\b|alimentar|macelleri|panificio|forno|ortofrutta|market|spesa/i],
 ['Transport',/trenitalia|italo|trenord|\batm\b|atac|uber|\bbolt\b|freenow|taxi|autostrad|telepass|\beni\b|\bq8\b|tamoil|\besso\b|\bshell\b|\berg\b|\bip\b|benzin|carburant|distributore|parcheggio|flixbus|ryanair|easyjet|ita airways|lime\b|bike|swapfiets/i],
 ['Home',/enel|\bhera\b|\ba2a\b|\biren\b|edison|plenitude|sorgenia|\btim\b|vodafone|windtre|fastweb|iliad|ikea|leroy|brico|affitto|condomin|idraulic|ferramenta|casa\b/i],
 ['Fun',/netflix|spotify|disney|prime video|dazn|cinema|teatro|steam|playstation|xbox|nintendo|ristorant|pizzeria|trattoria|osteria|mcdonald|burger|\bkfc\b|starbucks|just ?eat|deliveroo|glovo|\bbar\b|\bpub\b|gelateri|discotec|concert|ticketone|eventbrite|palestra/i]
];
function dlAmount(s){
  s=String(s).replace(/€|euro?|\u00a0/gi,'').trim();
  if(!/^[+\-−]?\s*\d[\d.,\s]*$/.test(s))return NaN;   // solo cifre (con € e segno): niente lettere o notazione scientifica
  s=s.replace(/[^\d.,]/g,'');
  if(!s)return NaN;
  const c=s.lastIndexOf(','),d=s.lastIndexOf('.'),i=Math.max(c,d);
  if(i>-1){
    const multi=(s.match(/[.,]/g)||[]).length>1&&(c<0||d<0);   // "1.234.567": solo separatori delle migliaia
    s=multi?s.replace(/[.,]/g,''):s.slice(0,i).replace(/[.,]/g,'')+'.'+s.slice(i+1);
  }
  const v=clampMoney(s);return v>0?v:NaN;
}
function handleDeepLink(){
  const m=location.hash.match(/^#\/(aggiungispesa|aggiungientrata)\/([^/]*)\/([^/]*)(?:\/([^/]*))?$/i);
  if(!m)return;
  history.replaceState(null,'',location.pathname+location.search);   // il link vale una sola volta: un ricaricamento non lo ripete
  if(!lsGet('setupDone')&&!allKeys().length)return;                   // prima configurazione ancora da fare
  const dec=x=>{try{return decodeURIComponent(x.replace(/\+/g,' ')).trim()}catch(e){return x.trim()}};
  const type=m[1].toLowerCase()==='aggiungientrata'?'in':'out',v=dlAmount(dec(m[2])),desc=dec(m[3]).slice(0,40);
  if(isNaN(v))return;
  const map=type==='in'?DL_IN:DL_OUT,given=map[dec(m[4]||'').toLowerCase()];
  const guess=(DL_GUESS.find(([,re])=>re.test(desc))||[])[0];
  const cat=given||(type==='in'?'OtherIn':guess||'Other');
  applyRecurring();
  const e=getExp(),now=Date.now();
  // l'automazione a volte scatta due volte: una stessa operazione entro 2 minuti non si duplica
  if(!e.some(x=>x.amount===v&&x.type===type&&x.desc===desc&&now-x.date<120000)){
    e.push({amount:v,cat,date:uniqueDate(e),desc,recurring:false,type});saveExp(e);
  }
  show('home','nav-home');load();refreshActivityIfVisible();showConfirm();
}
window.addEventListener('hashchange',handleDeepLink);

function initApp(){
  // le preferenze lette prima del caricamento del database vengono riallineate
  {const l=lsGet('lang');if(TRANSLATIONS[l]&&l!==currentLang){currentLang=l;T=TRANSLATIONS[l];}
   const tp=lsGet('theme');if(['light','dark','auto'].includes(tp))themePref=tp;
   const ac=lsGet('accent')||'';if(/^#[0-9a-f]{6}$/i.test(ac))accent=ac.toUpperCase();}
  applyTheme();
  renderAccentUI();
  migrateMonthKeys();
  applyLang();
  renderThemeButtons();
  load();
  // chi ha già dati (installazione precedente) salta la configurazione
  if(!lsGet('setupDone')&&!allKeys().length&&!getBudget()){
    // prima apertura: propone la lingua del dispositivo, se supportata
    if(!lsGet('lang')){
      const nl=((navigator.language||'en')+'').slice(0,2).toLowerCase();
      if(TRANSLATIONS[nl]&&nl!==currentLang)setLang(nl,null);
    }
    document.querySelectorAll('#setupPage .lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===currentLang));
    document.body.classList.add('setup');show('setupPage',null);setupGo(1);
  }
  handleDeepLink();
}
function boot(){DB.init().then(initApp,initApp);}   // l'app parte solo dopo aver caricato i dati
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',boot);
}else{
  boot();
}