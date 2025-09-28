import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuid } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '..', 'data', 'announcements.json');

async function loadData() {
  const raw = await readFile(dataPath, 'utf-8');
  return JSON.parse(raw);
}

async function saveData(data) {
  await writeFile(dataPath, JSON.stringify(data, null, 2));
}

export async function getAll(req, res, next) {
  try {
    const data = await loadData();
    return res.json(data.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (e) { next(e); }
}

export async function create(req, res, next) {
  try {
    const { title, description = '' } = req.body;
    if(!title) return res.status(400).json({ message: 'Title is required' });
    const data = await loadData();
    const item = {
      id: uuid(),
      title,
      description,
      status: 'active',
      createdAt: new Date().toISOString(),
      closedAt: null,
      comments: [],
      like: 0,
      dislike: 0
    };
    data.unshift(item);
    await saveData(data);
    return res.status(201).json(item);
  } catch (e) { next(e); }
}

export async function updateStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if(!['active','closed'].includes(status)) return res.status(400).json({ message: 'Invalid status'});
    const data = await loadData();
    const idx = data.findIndex(a => a.id === id);
    if(idx === -1) return res.status(404).json({ message: 'Not found'});
    data[idx].status = status;
    data[idx].closedAt = status === 'closed' ? new Date().toISOString() : null;
    await saveData(data);
    return res.json(data[idx]);
  } catch (e) { next(e); }
}

// Extra endpoints (optional for likes / comments) not yet used by frontend but ready
export async function addComment(req, res, next) {
  try {
    const { id } = req.params;
    const { comment } = req.body;
    if(!comment) return res.status(400).json({ message: 'Comment required'});
    const data = await loadData();
    const item = data.find(a => a.id === id);
    if(!item) return res.status(404).json({ message: 'Not found'});
    item.comments.push(comment);
    await saveData(data);
    return res.status(201).json(item);
  } catch (e) { next(e); }
}

export async function reactAnnouncement(req, res, next) {
  try {
    const { id } = req.params;
    const { type } = req.body; // 'like' | 'dislike'
    if(!['like','dislike'].includes(type)) return res.status(400).json({ message: 'Invalid type'});
    const data = await loadData();
    const item = data.find(a => a.id === id);
    if(!item) return res.status(404).json({ message: 'Not found'});
    item[type] = (item[type] || 0) + 1;
    await saveData(data);
    return res.json(item);
  } catch (e) { next(e); }
}
