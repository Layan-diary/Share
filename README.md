# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


npm run dev

C:\Users\Ruffin>ollama run llama3.2
>>> j'ai un row qui contient 4 columns, comment appeler ce fait que quand l'utilisateur clique sur un colonne, ce dernie... r change comme étant selectionné ?
Il semble que vous cherchiez à implémenter une fonctionnalité de sélection d'éléments dans votre tableau (tableau)
en utilisant JavaScript et la bibliothèque Bootstrap. Le terme "selection" que vous recherchez est couramment
appelé "selection multiple" ou "selection multiple permettant des déplacements".

Voici quelques étapes pour vous aider à réaliser ce type de fonctionnalité :

### Utilisation d'un library tel que Select2

Une façon simple et efficace consiste à utiliser une bibliothèque telle que Select2, qui vous permet de
sélectionner plusieurs éléments en cliquant dessus.

**Exemple de code**

```html
<input type="text" class="select2" style="width: 100%" />
```

**Exemple de fonctionnalité intégrée à Select2**

Vous pouvez également utiliser la fonctionnalité d'auto-complétion et de sélection de plusieurs éléments pour
votre tableau en utilisant la bibliothèque Select2.

```html
<table id="example" class="table table-bordered table-hover">
    <thead>
        <tr>
            <th data-priority="1">Action</th>
            <th data-priority="2">Description</th>
            <th data-priority="3">Date de mise à jour</th>
            <th data-priority="4">Statut</th>
        </tr>
    </thead>
    <tbody id="tablebody">
        <!-- Vos données ici -->
    </tbody>
</table>

<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
<script>
  $(document).ready(function() {
      var table = $('#example').DataTable({
          'columnDefs': [
              { targets: 0, class: 'select-all' },
              { targets: 1, class: 'select-all' },
              { targets: 2, class: 'select-all' },
              { targets: 3, class: 'select-all' }
          ],
          'columnFilter': true,
          "initComplete": function () {
            $(this.api().column(0).data()).on('change', function(e) {
                var selected = this.api().row(0, false).nodes();
                // Effectuez des actions sur vos données ici
            });
          },
      });

      select2_init();
  });

  function select2_init() {
    $('.select2').select2({
        theme: 'bootstrap',
    });
  }
</script>
```

**Utilisation de la propriété `selection`**

Vous pouvez également utiliser la propriété `selection` pour spécifier si les éléments doivent être sélectionnés
ou non.

```html
<table id="example" class="table table-bordered table-hover selection">
    <thead>
        <tr>
            <th data-priority="1">Action</th>
            <th data-priority="2">Description</th>
            <th data-priority="3">Date de mise à jour</th>
            <th data-priority="4">Statut</th>
        </tr>
    </thead>
    <tbody id="tablebody">
        <!-- Vos données ici -->
    </tbody>
</table>

<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
<script>
  $(document).ready(function() {
      var table = $('#example').DataTable({
          'selection': true,
        });
  });
</script>
```

Le choix des bibliothèques et des fonctionnalités dépend de vos besoins spécifiques. Il est essentiel de choisir
la solution qui convient le mieux à votre projet.

J'espère que cette réponse vous a aidé à comprendre comment mettre en œuvre une fonctionnalité de sélection
d'éléments dans votre tableau en utilisant JavaScript et Bootstrap.