# Capítulo 4: Operador Multiplicador y Simetría Hermítica sobre la Línea Crítica

## 4.1 Operador Multiplicador de Riemann-Xi
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función entera completada de Riemann. En el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$, se define el operador multiplicador $\Xi: \mathcal{D}(\Xi) \subset \mathcal{H} \to \mathcal{H}$ sobre el dominio denso:
$$\mathcal{D}(\Xi) = \left\{ f \in L^2(\mathbb{R}, d\gamma) \; \middle| \; \gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
mediante la asignación funcional $(\Xi f)(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma)$ para casi todo $\gamma \in \mathbb{R}$.

### Lema 4.1 (Realidad y Hermiticidad Espectral de $\Xi$)
La función de evaluación sobre la línea crítica $\gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right)$ toma valores estrictamente reales para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador multiplicador $\Xi$ definido sobre $\mathcal{D}(\Xi)$ es un operador autoadjunto sobre el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Considerando la relación funcional simétrica de la función zeta completada, $\xi(s) = \xi(1-s)$ para todo $s \in \mathbb{C}$, evaluamos dicha identidad sobre la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, dado que la función completada $\xi(s)$ es real para todo $s \in \mathbb{R}$, el principio de reflexión de Schwarz establece que $\overline{\xi(s)} = \xi(\bar{s})$ para todo $s \in \mathbb{C}$. Evaluando el conjugado complejo en $s = \frac{1}{2} + i\gamma$:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Igualando ambas expresiones para la evaluación en $\frac{1}{2} - i\gamma$, se concluye que:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\frac{1}{2} + i\gamma\right), \quad \forall \gamma \in \mathbb{R}.$$
Por lo tanto, la función multiplicadora $\phi(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right)$ es de valores estrictamente reales. Puesto que el operador $\Xi$ se expresa como la multiplicación por una función real continua y medible $\phi(\gamma)$, la teoría espectral en espacios de Hilbert garantiza que $\Xi = \Xi^*$. ◼