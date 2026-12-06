# Brew Box — Wireframes

These low-fidelity wireframes document three important application screens. They are layout plans, not screenshots.

## Screen 1 — Overview dashboard (desktop)

```text
+----------------------+------------------------------------------------------+
| BREW BOX             | Brew Box / Overview                    Demo  [BB]   |
| ADMIN WORKSPACE      |                                                      |
|                      | Good afternoon.                                      |
| WORKSPACE            | Here is what is happening with Brew Box today.       |
| [Overview]           |                                                      |
| [Customers]          | +--------------+ +--------------+ +----------------+|
| [Subscriptions]      | | Customers    | | Active plans | | Open orders    ||
| [Orders]             | |      24      | |      18      | |       6        ||
| [Inventory]          | +--------------+ +--------------+ +----------------+|
|                      |                                                      |
| Thoughtfully sourced | +--------------------------+ +--------------------+ |
| One great coffee     | | Order snapshot            | | Quick actions      | |
| delivered monthly    | | Total order value         | | Add a customer     | |
|                      | | Bar activity illustration | | Review plans       | |
|                      | +--------------------------+ +--------------------+ |
+----------------------+------------------------------------------------------+
```

## Screen 2 — Customer directory

```text
+----------------------+------------------------------------------------------+
| BREW BOX             | Brew Box / Customers                    Demo  [BB]   |
| [Overview]           | Customers                          [+ Add Customer] |
| [Customers]          | Keep customer contact records organized.            |
| [Subscriptions]      | [ Search records...             ] [Export]          |
| [Orders]             |                                                      |
| [Inventory]          | NAME             EMAIL          JOINED       STATUS  |
|                      | Jordan Lee       jordan@...     2026-11-03   Active  |
|                      | Morgan Taylor    morgan@...     2026-11-12   Active  |
|                      | Casey Rivera     casey@...      2026-10-20   Paused  |
|                      |                                                      |
|                      | Showing 3 of 3 records                              |
+----------------------+------------------------------------------------------+
```

## Screen 3 — Add record dialog

```text
                 +-----------------------------------+
                 | ADD CUSTOMER                  [X] |
                 |                                   |
                 | Full name                         |
                 | [_____________________________]   |
                 |                                   |
                 | Email address                     |
                 | [_____________________________]   |
                 |                                   |
                 |                 [Cancel] [Save]   |
                 +-----------------------------------+
```

## Mobile adaptation

On narrow screens, the sidebar becomes a horizontally scrollable navigation row, summary cards become two columns, and tables remain usable through horizontal scrolling. Dialogs fit within the viewport.
