
type User = {
  id: string;
  email: string;
  password: string; // для mock: plain text
  name?: string;
};

const createId = () => Math.random().toString(36).slice(2, 9);

const users: User[] = [
  { id: 'u1', email: 'demo@demo.com', password: 'demo123', name: 'Demo User' }
];

// простая in-memory коллекция транзакций/категорий (пример)
const transactions = [
  { id: 't1', userId: 'u1', type: 'expense', amount: 1000, categoryId: 'c1', date: new Date().toISOString(), note: '' }
];
const categories = [{ id: 'c1', name: 'Food', type: 'expense', color: '#f44336' }];
const budgets = [];

export const handlers = [
  // login
  rest.post('/auth/login', async (req, res, ctx) => {
    const { email, password } = await req.json();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return res(ctx.status(401), ctx.json({ message: 'Invalid credentials' }));

    const token = 'mock-token-' + user.id;
    return res(ctx.status(200), ctx.json({ user: { id: user.id, email: user.email, name: user.name }, token }));
  }),

  // signup
  rest.post('/auth/signup', async (req, res, ctx) => {
    const { email, password, name } = await req.json();
    if (users.some(u => u.email === email)) {
      return res(ctx.status(409), ctx.json({ message: 'Email already exists' }));
    }
    const newUser = { id: createId(), email, password, name };
    users.push(newUser);
    const token = 'mock-token-' + newUser.id;
    return res(ctx.status(201), ctx.json({ user: { id: newUser.id, email: newUser.email, name }, token }));
  }),

  // get user by id
  rest.get('/users/:id', (req, res, ctx) => {
    const { id } = req.params as { id: string };
    const u = users.find(x => x.id === id);
    if (!u) return res(ctx.status(404));
    return res(ctx.json({ id: u.id, email: u.email, name: u.name }));
  }),

  // transactions (filter by userId query param)
  rest.get('/transactions', (req, res, ctx) => {
    const userId = req.url.searchParams.get('userId');
    const result = userId ? transactions.filter(t => t.userId === userId) : transactions;
    return res(ctx.json(result));
  }),

  // categories
  rest.get('/categories', (req, res, ctx) => res(ctx.json(categories))),

  // budgets
  rest.get('/budgets', (req, res, ctx) => res(ctx.json(budgets)))
];
