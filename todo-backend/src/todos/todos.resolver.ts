import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { TodosService } from './todos.service';
import { Todo } from './todo.entity';
import { CreateTodoInput } from './dto/create-todo.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface GraphQLRequestContext {
  req: {
    user: {
      userId: string;
    };
  };
}

@UseGuards(JwtAuthGuard)
@Resolver(() => Todo)
export class TodosResolver {
  constructor(private readonly todosService: TodosService) {}

  @Query(() => [Todo])
  listTodos(@Context() ctx: GraphQLRequestContext): Promise<Todo[]> {
    return this.todosService.findAll(ctx.req.user.userId);
  }

  @Mutation(() => Todo)
  createTodo(
    @Args('input') input: CreateTodoInput,
    @Context() ctx: GraphQLRequestContext,
  ): Promise<Todo> {
    return this.todosService.create(input, ctx.req.user.userId);
  }
}
