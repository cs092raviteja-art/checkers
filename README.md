# checkers

- A board game with 8 \* 8 cells with alternative dark and light colors. - Coins are placed only dark sides - Each player gets 12 coins on their sides.

### Create A Board

- Create a board with:
    - Rows and columns from 0 to 7 each
    - Total no of 64 cells.
    - Colour every alternative cell with dark shade.
    - Starting point of board (x, y).
- Board should a 2d array with 8 rows and each row with 8 columns
- Numbers representing type of coins
    - 0 = No coins
    - 1 = player 1
    - 2 = player 2
    - 3 = player 1 master coin
    - 4 = player 2 master coin
- Start board array with
    - 0's, 1's and 2's representing players and empty spaces.
    - This shows the beginning of the game
- Board geometry v/s coordinate geometry
    - x = boardX + column \* columnSize.
    - y = boardY + row \* rowSize.
    - column = | (x - boardX) / columnSize |
    - row = | (y - boardY) / rowSize |
- Detect mouse clicks
- Convert mouse coordinates into board geometry
- Identified selected pieces
- Calculate possible destinations
- Validate movements
- Game status update after every move
- Switch turns
- Calculate capture possibilities
- Validate landing positions
- Remove captured coin

#### Advanced

- Game restart
- Mandatory captures.
- Multiple captures
- Master coins / Promotion
- Game over detection
- Winner declaration
