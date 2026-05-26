import { describe, it, expect, beforeEach } from 'vitest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../tournament';
import { addCommentary, listCommentary } from '../commentary';

describe('commentary model', () => {
  beforeEach(() => {
    freshDb();
    createTournament({ id:'t1', name:'X', format:'single', status:'in_progress', teams:['A','B','C','D'], seeding:'random', slug:'sl', editToken:'tk' });
  });

  it('persists and lists by tournament, newest first', () => {
    addCommentary({ id:'c1', tournamentId:'t1', author:'Desk', body:'First post' });
    addCommentary({ id:'c2', tournamentId:'t1', author:'Desk', body:'Second post' });
    const list = listCommentary('t1');
    expect(list.map(c => c.id)).toEqual(['c2', 'c1']);
  });
});
