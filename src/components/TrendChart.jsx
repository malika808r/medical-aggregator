import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const TrendChart = ({ articles }) => {
  
  const data = useMemo(() => {
    return articles.reduce((acc, article) => {
      const year = article.publication_year;
      if (!year) return acc;
      const existing = acc.find(item => item.year === year);
      if (existing) {
        existing.count += 1;
      } else {
        acc.push({ year, count: 1 });
      }
      return acc;
    }, []).sort((a, b) => a.year - b.year);
  }, [articles]); 

  if (data.length === 0) return null;

  return (
    
    <div style={{ width: '100%', height: 200, marginBottom: '30px', padding: '20px', backgroundColor: 'transparent', borderBottom: '1px solid #D1CDC7' }}>
      <h4 style={{ margin: '0 0 15px 0', color: '#1A1C18', fontFamily: "'Playfair Display', serif" }}>Аналитика публикаций по годам</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="year" stroke="#1A1C18" fontSize={12} />
          <YAxis allowDecimals={false} stroke="#1A1C18" fontSize={12} />
          <Tooltip 
            cursor={{fill: '#F4F2EF'}} 
            contentStyle={{ backgroundColor: '#1A1C18', color: '#F4F2EF', borderRadius: '4px', border: 'none' }}
          />
          {}
          <Bar dataKey="count" fill="#1A1C18" radius={[4, 4, 0, 0]} /> 
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;