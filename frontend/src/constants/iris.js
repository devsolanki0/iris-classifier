export const FEATURES = [
  {
    key: 'sepal length (cm)',
    label: 'Sepal Length',
    min: 4.3,
    max: 7.9,
    mean: 5.8,
    step: 0.1,
    unit: 'cm',
  },
  {
    key: 'sepal width (cm)',
    label: 'Sepal Width',
    min: 2.0,
    max: 4.4,
    mean: 3.1,
    step: 0.1,
    unit: 'cm',
  },
  {
    key: 'petal length (cm)',
    label: 'Petal Length',
    min: 1.0,
    max: 6.9,
    mean: 3.8,
    step: 0.1,
    unit: 'cm',
  },
  {
    key: 'petal width (cm)',
    label: 'Petal Width',
    min: 0.1,
    max: 2.5,
    mean: 1.2,
    step: 0.1,
    unit: 'cm',
  },
];

export const SPECIES_META = {
  setosa: {
    name: 'Iris setosa',
    shortName: 'Setosa',
    accent: '#5B5BD6',
    softBg: '#F0F0FF',
    border: '#D6D8FA',
    summary: 'Compact petals paired with wide, rounded outer sepals.',
  },
  versicolor: {
    name: 'Iris versicolor',
    shortName: 'Versicolor',
    accent: '#0D9488',
    softBg: '#EDFBF8',
    border: '#B8EFE5',
    summary: 'Balanced mid-sized petals and moderate sepal proportions.',
  },
  virginica: {
    name: 'Iris virginica',
    shortName: 'Virginica',
    accent: '#C0267D',
    softBg: '#FDF2F8',
    border: '#F7CEE6',
    summary: 'Elongated, broad petals with prominent overall dimensions.',
  },
};

export const SAMPLE_PRESETS = [
  {
    id: 'setosa',
    label: 'Setosa',
    values: {
      'sepal length (cm)': 5.1,
      'sepal width (cm)': 3.5,
      'petal length (cm)': 1.4,
      'petal width (cm)': 0.2,
    },
  },
  {
    id: 'versicolor',
    label: 'Versicolor',
    values: {
      'sepal length (cm)': 7.0,
      'sepal width (cm)': 3.2,
      'petal length (cm)': 4.7,
      'petal width (cm)': 1.4,
    },
  },
  {
    id: 'virginica',
    label: 'Virginica',
    values: {
      'sepal length (cm)': 6.3,
      'sepal width (cm)': 3.3,
      'petal length (cm)': 6.0,
      'petal width (cm)': 2.5,
    },
  },
];

export const DEFAULT_VALUES = { ...SAMPLE_PRESETS[0].values };
