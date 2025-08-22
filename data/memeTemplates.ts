export interface MemeTemplate {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  textAreas: TextArea[];
  trending?: boolean;
}

export interface TextArea {
  id: string;
  defaultText: string;
  x: number; // percentage
  y: number; // percentage
  width: number; // percentage
  height: number; // percentage
  fontSize: number;
  color: string;
  fontFamily: string;
  textAlign: 'left' | 'center' | 'right';
  strokeColor?: string;
  strokeWidth?: number;
}

export const memeTemplates: MemeTemplate[] = [
  {
    id: '1',
    name: 'Drake Pointing',
    category: 'classics',
    imageUrl: 'https://i.imgflip.com/30b1gx.jpg',
    trending: true,
    textAreas: [
      {
        id: 'top',
        defaultText: 'TOP TEXT',
        x: 50,
        y: 25,
        width: 45,
        height: 20,
        fontSize: 24,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 2,
      },
      {
        id: 'bottom',
        defaultText: 'BOTTOM TEXT',
        x: 50,
        y: 75,
        width: 45,
        height: 20,
        fontSize: 24,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 2,
      }
    ]
  },
  {
    id: '2',
    name: 'Distracted Boyfriend',
    category: 'classics',
    imageUrl: 'https://i.imgflip.com/1ur9b0.jpg',
    trending: true,
    textAreas: [
      {
        id: 'girlfriend',
        defaultText: 'GIRLFRIEND',
        x: 20,
        y: 15,
        width: 25,
        height: 15,
        fontSize: 20,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#000000',
        strokeWidth: 2,
      },
      {
        id: 'guy',
        defaultText: 'GUY',
        x: 50,
        y: 85,
        width: 20,
        height: 10,
        fontSize: 18,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#000000',
        strokeWidth: 2,
      },
      {
        id: 'other_woman',
        defaultText: 'OTHER WOMAN',
        x: 75,
        y: 20,
        width: 20,
        height: 15,
        fontSize: 16,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#000000',
        strokeWidth: 2,
      }
    ]
  },
  {
    id: '3',
    name: 'Two Buttons',
    category: 'decision',
    imageUrl: 'https://i.imgflip.com/1g8my4.jpg',
    textAreas: [
      {
        id: 'button1',
        defaultText: 'BUTTON 1',
        x: 20,
        y: 30,
        width: 25,
        height: 15,
        fontSize: 16,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
      },
      {
        id: 'button2',
        defaultText: 'BUTTON 2',
        x: 55,
        y: 45,
        width: 25,
        height: 15,
        fontSize: 16,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
      }
    ]
  },
  {
    id: '4',
    name: 'Expanding Brain',
    category: 'trending',
    imageUrl: 'https://i.imgflip.com/1jwhww.jpg',
    trending: true,
    textAreas: [
      {
        id: 'level1',
        defaultText: 'SMALL BRAIN',
        x: 75,
        y: 12,
        width: 23,
        height: 12,
        fontSize: 14,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 1,
      },
      {
        id: 'level2',
        defaultText: 'NORMAL BRAIN',
        x: 75,
        y: 37,
        width: 23,
        height: 12,
        fontSize: 14,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 1,
      },
      {
        id: 'level3',
        defaultText: 'BIG BRAIN',
        x: 75,
        y: 62,
        width: 23,
        height: 12,
        fontSize: 14,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 1,
      },
      {
        id: 'level4',
        defaultText: 'GALAXY BRAIN',
        x: 75,
        y: 87,
        width: 23,
        height: 12,
        fontSize: 14,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 1,
      }
    ]
  },
  {
    id: '5',
    name: 'This Is Fine',
    category: 'reaction',
    imageUrl: 'https://i.imgflip.com/26am.jpg',
    textAreas: [
      {
        id: 'top',
        defaultText: 'THIS IS FINE',
        x: 50,
        y: 10,
        width: 90,
        height: 15,
        fontSize: 28,
        color: '#000000',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#FFFFFF',
        strokeWidth: 2,
      }
    ]
  },
  {
    id: '6',
    name: 'Woman Yelling at Cat',
    category: 'reaction',
    imageUrl: 'https://i.imgflip.com/345v97.jpg',
    trending: true,
    textAreas: [
      {
        id: 'woman',
        defaultText: 'ANGRY WOMAN',
        x: 25,
        y: 10,
        width: 35,
        height: 20,
        fontSize: 18,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#000000',
        strokeWidth: 2,
      },
      {
        id: 'cat',
        defaultText: 'CONFUSED CAT',
        x: 75,
        y: 10,
        width: 35,
        height: 20,
        fontSize: 18,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center',
        strokeColor: '#000000',
        strokeWidth: 2,
      }
    ]
  }
];

export const getTemplatesByCategory = (category?: string) => {
  if (!category) return memeTemplates;
  return memeTemplates.filter(template => template.category === category);
};

export const getTrendingTemplates = () => {
  return memeTemplates.filter(template => template.trending);
};

export const getTemplateById = (id: string) => {
  return memeTemplates.find(template => template.id === id);
};