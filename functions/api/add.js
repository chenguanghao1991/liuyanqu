// Cloudflare Pages Functions - 根目录提交留言接口
export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();
    const { text, pid } = body;

    // 校验留言内容
    if (!text || text.trim() === '' || text.length > 500) {
      return new Response(JSON.stringify({ 
        success: false, 
        msg: '留言不能为空且不超过500字' 
      }), {
        status: 400,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }

    // 读取现有留言（无数据则初始化为空数组）
    let msgList = [];
    const existing = await env.CommentDB.get('msgList');
    if (existing) msgList = JSON.parse(existing);

    // 构造新留言数据
    const newMsg = {
      id: Date.now() + Math.floor(Math.random() * 1000), // 唯一ID
      text: text.trim(),
      pid: pid || 0, // 父ID（回复用）
      time: new Date().toLocaleString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      })
    };

    // 添加新留言并保存到KV
    msgList.push(newMsg);
    await env.CommentDB.put('msgList', JSON.stringify(msgList));

    return new Response(JSON.stringify({ 
      success: true, 
      data: newMsg 
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ 
      success: false, 
      msg: e.message 
    }), {
      status: 500,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}

// 处理OPTIONS预检请求
export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}