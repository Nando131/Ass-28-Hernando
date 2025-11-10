export async function PUT(req, { params }) {
  try {
    const id = parseInt(params.id);
    const body = await req.json();

    if (!body.name || !body.age || body.age < 1)
      return new Response(JSON.stringify({ error: "Invalid data" }), { status: 400 });

    students = students.map((s) => (s.id === id ? { ...s, ...body } : s));
    return Response.json({ success: true });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to update student" }), { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const id = parseInt(params.id);
    students = students.filter((s) => s.id !== id);
    return Response.json({ success: true });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to delete student" }), { status: 500 });
  }
}
