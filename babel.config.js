module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@constants': './constants',
            '@components': './component',
            '@utils': './utils',
            '@context': './context',
            '@theme': './theme',
            '@hooks': './hooks',
            '@screens': './screens',
            '@navigation': './navigation',
            '@config': './config',
          },
        },
      ],
    ],
  };
};

