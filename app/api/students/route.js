let students = [
  { id: 1, name: "Hernando", age: 15 },
  { id: 2, name: "Budi", age: 16 },
];

export async function GET() {
  return Response.json(students);
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.name || !body.age || body.age < 1)
      return new Response(JSON.stringify({ error: "Invalid data" }), { status: 400 });

    const newStudent = { id: Date.now(), ...body };
    students.push(newStudent);
    return Response.json(newStudent, { status: 201 });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to add student" }), { status: 500 });
  }
}
