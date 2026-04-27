// Cloudflare Pages Functions - 根目录保存/删除留言接口
export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();
    const { msgList } = body;

    // 校验数据格式
    if (!Array.isArray(msgList)) {
      return new Response(JSON.stringify({ 
        success: false, 
        msg: '数据格式错误，必须为数组' 
      }), {
        status: 400,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }

    // 保存到KV
    await env.CommentDB.put('msgList', JSON.stringify(msgList));

    return new Response(JSON.stringify({ success: true }), {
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