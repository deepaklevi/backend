import {Router} from 'express';
const router = Router();
const notes = [];
let nextID = 1;

// get request to /notes
router.get('/',(req,res) =>{
  res.json(notes);
})

//post request to notes

router.post('/',(req,res) =>{
  const {title,body} = req.body;
  const note = {id:nextID++,title,body}
  notes.push(note)
  res.status(201).json(note);
})

// put request 

router.put('/:id', (req,res) =>{
  const id =  parseInt(req.params.id);
  const note = notes.find(n => n.id === id)
  if(!note) return res.status(404).json({error:'did not found thid id'})
  note.title= req.body.title ||  note.title;
  note.body = req.body.body || note.body;
  res.json(note);

})

// delete request

router.delete('/:id', (req,res) =>{
  const id = parseInt(req.params.id);
  notes = notes.filter(n => n.id !== id);
  res.json({message: 'id deleted'})
})

export default router