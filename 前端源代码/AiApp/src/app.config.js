export default {
  pages: [
    'pages/login/index',
    'pages/index/index',
    'pages/register/index',
    'pages/register/registerStep/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'AI情感分析',
    navigationBarTextStyle: 'black'
  },
  plugins: {
    "WechatSI": {
      "version": "0.3.3",
      "provider": "wx069ba97219f66d99"
    }
  },
  debug: false,
  enableShareAppMessage: true,
  enableShareTimeline: true
}
