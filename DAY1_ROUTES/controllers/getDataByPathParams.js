import { startups } from '../data.js'

export const getDataByPathParams = (req, res) => {
  
  const { field, term } = req.params
    
  const allowedFields = ['country', 'continent', 'industry']


  if (!allowedFields.includes(field)) {
    return res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
  }

  const filteredData = startups.filter(
    startup => startup[field].toLowerCase() === term.toLowerCase()
  )
   res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(filteredData, null, 2));
//   res.json(filteredData)

}