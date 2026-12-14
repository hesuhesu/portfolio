package com.healingsam.angeljournal.common.aspect;


import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class ServiceAspect {

    @Pointcut("execution(* com.healingsam.angeljournal..service..*(..))")
    public void allServiceMethods() {
    }

    @After("allServiceMethods()")
    public void afterService(JoinPoint jp) {
        CustomRoutingDataSource.clear();
    }
}