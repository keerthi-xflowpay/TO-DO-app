import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { TodosService } from './todos.service';
import { Todo } from './todo.entity';
import { CreateTodoInput } from './dto/create-todo.dto';

@Resolver(() => Todo)
export class TodosResolver {
  constructor(private readonly todosService: TodosService) {}

  @Query(() => [Todo])
  listTodos(): Promise<Todo[]> {
    return this.todosService.findAll();
  }

  @Mutation(() => Todo)
  createTodo(@Args('input') input: CreateTodoInput): Promise<Todo> {
    return this.todosService.create(input);
  }
}
