# CAPÍTULO 3
## Curvatura de Frenet-Serret, Geometría Transversal de la Superficie Inmersa y el Potencial Cuántico de Schrödinger

---

### 3.1 Geometría Extrínseca y Curvatura de Frenet-Serret de la Curva Base

Una vez establecida la inmersión suave de la trayectoria helicoidal $\gamma(u)$ en $(\mathbb{R}^4, \langle \cdot, \cdot \rangle_{\mathbb{R}^4})$ y la construcción de la función de recuento espectral en los capítulos precedentes, extendemos la caracterización del flujo mediante la invarianza por reparametrización geométrica y las invariantes diferenciales de Frenet-Serret.

Sea $\gamma: [0, \infty) \to \mathbb{R}^4$ la curva inmersa definida por:

$$\gamma(u) = \big(a u \cos u, \; a u \sin u, \; 0, \; 0\big)^T, \quad a > 0$$

#### Teorema 3.1 (Geometría Intrínseca y Curvatura Extrínseca de Frenet-Serret)
*La métrica inducida sobre la trayectoria, su segunda derivada vectorial, el escalar de curvatura geométrica $\kappa(u)$ y sus expansiones asintóticas en el espacio de configuración están determinados unívocamente por:*

1. *Campos vectoriales de velocidad y aceleración:*
   $$\gamma'(u) = a\big(\cos u - u\sin u, \; \sin u + u\cos u, \; 0, \; 0\big)^T$$
   $$\gamma''(u) = a\big(-2\sin u - u\cos u, \; 2\cos u - u\sin u, \; 0, \; 0\big)^T$$

2. * Norma de velocidad y aceleración:*
   $$\|\gamma'(u)\| = a\sqrt{1+u^2}, \quad \|\gamma''(u)\| = a\sqrt{4+u^2}$$

3. *Escalar de curvatura de Frenet-Serret exacto:*
   $$\kappa(u) = \frac{\|\gamma'(u) \wedge \gamma''(u)\|}{\|\gamma'(u)\|^3} = \frac{u^2 + 2}{a(1 + u^2)^{3/2}}$$

4. *Desarrollo asintótico respecto al parámetro de longitud de arco $s$:*
   $$\kappa(s) = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(\frac{\ln s}{s^{3/2}}\right) \quad \text{cuando } s \to \infty$$

##### Demostración.
Derivando directamente las componentes de la inmersión $\gamma(u)$ respecto al parámetro angular $u$, obtenemos el campo de velocidad $\gamma'(u)$ y el campo de aceleración $\gamma''(u)$. Evaluando los productos escalares euclidianos correspondientes:

$$\langle \gamma'(u), \gamma''(u) \rangle_{\mathbb{R}^4} = a^2 \left( (\cos u - u\sin u)(-2\sin u - u\cos u) + (\sin u + u\cos u)(2\cos u - u\sin u) \right) = a^2 u$$

Aplicando la identidad algebraica de Lagrange para la norma de la 2-forma bivectorial de aceleración en el espacio vectorial $\mathbb{R}^4$:

$$\|\gamma'(u) \wedge \gamma''(u)\|^2 = \|\gamma'(u)\|^2 \|\gamma''(u)\|^2 - \langle \gamma'(u), \gamma''(u) \rangle^2$$

$$\|\gamma'(u) \wedge \gamma''(u)\|^2 = a^2(1+u^2) \cdot a^2(4+u^2) - (a^2 u)^2 = a^4(u^4 + 5u^2 + 4 - u^2) = a^4(u^2 + 2)^2$$

Tomando la raíz cuadrada positiva obtenemos $\|\gamma'(u) \wedge \gamma''(u)\| = a^2(u^2 + 2)$. Sustituyendo esta norma en la definición clásica de la curvatura de Frenet-Serret para curvas parametrizadas por un parámetro arbitrario:

$$\kappa(u) = \frac{\|\gamma'(u) \wedge \gamma''(u)\|}{\|\gamma'(u)\|^3} = \frac{a^2(u^2+2)}{a^3(1+u^2)^{3/2}} = \frac{u^2+2}{a(1+u^2)^{3/2}}$$

Expresando el escalar $\kappa(u)$ en desarrollo asintótico de potencias inversas de $u \to \infty$:

$$\kappa(u) = \frac{u^2(1 + 2u^{-2})}{a u^3 (1 + u^{-2})^{3/2}} = \frac{1}{a u} \left(1 + \frac{2}{u^2}\right)\left(1 - \frac{3}{2u^2} + \mathcal{O}(u^{-4})\right) = \frac{1}{au} + \mathcal{O}(u^{-3})$$

Sustituyendo el difeomorfismo inverso de la longitud de arco $u(s) = \sqrt{\frac{2s}{a}} - \frac{\ln(2s/a) + 1 + 2\ln 2}{4\sqrt{2s/a}} + \mathcal{O}(s^{-1/2} \ln^2 s)$ formulado en el Teorema 1.1:

$$\kappa(s) = \frac{1}{a \left( \sqrt{\frac{2s}{a}} + \mathcal{O}\left(\frac{\ln s}{s^{1/2}}\right) \right)} = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(\frac{\ln s}{s^{3/2}}\right)$$

Lo cual completa de manera rigurosa el cálculo del escalar de curvatura extrínseca. $\blacksquare$

---

### 3.2 Geometría Transversal de la Superficie Inmersa y Foliación Métrica

Para construir la variedad Riemanniana bidimensional subyacente al flujo de cuantización espectral, extendemos la trayectoria transversalmente mediante una foliación normal sobre las dimensiones latentes de $\mathbb{R}^4$.

Sea $\Sigma \subset \mathbb{R}^4$ la variedad bidimensional con borde inmersa mediante la aplicación suave $X: (0, \infty) \times (-\delta, \delta) \to \mathbb{R}^4$:

$$X(u, v) = \gamma(u) + v V(u)$$

donde $V(u) = \big(0, 0, \cos(u/2), \sin(u/2)\big)^T$ denota un campo vectorial unitario normal a la curva $\gamma(u)$ en $\mathbb{R}^4$.

#### Lema 3.2 (Diagonalización Rigurosa del Tensor Métrico Inducido)
*El tensor métrico inducido $g = X^* g_{\mathbb{R}^4}$ en las coordenadas transversales $(u,v)$ sobre la superficie $\Sigma$ es ortogonal y adopta la representación exacta:*

$$g = g_{uu}(u,v) \, du^2 + g_{vv}(u,v) \, dv^2 = \left( a^2(1 + u^2) + \frac{v^2}{4} \right) du^2 + dv^2$$

##### Demostración.
Calculamos las derivadas parciales de la aplicación de inmersión $X(u,v)$ con respecto a las coordenadas del dominio:

$$X_u = \frac{\partial X}{\partial u} = \gamma'(u) + v V'(u), \quad X_v = \frac{\partial X}{\partial v} = V(u)$$

Donde el vector de variación de la normal transversal viene dado por:

$$V'(u) = \left(0, \; 0, \; -\frac{1}{2}\sin(u/2), \; \frac{1}{2}\cos(u/2)\right)^T$$

Analizando la estructura vectorial por bloques en $\mathbb{R}^4 = \mathbb{R}^2 \oplus \mathbb{R}^2$, observamos que las dos últimas componentes de $\gamma'(u)$ son idénticamente nulas, mientras que las dos primeras componentes de $V(u)$ y $V'(u)$ son nulas. Consiguientemente, los productos escalares cruzados satisfacen:

$$\langle \gamma'(u), V(u) \rangle_{\mathbb{R}^4} = 0, \quad \langle \gamma'(u), V'(u) \rangle_{\mathbb{R}^4} = 0$$

Evaluando las componentes de la primera forma fundamental $g_{ij} = \langle X_i, X_j \rangle_{\mathbb{R}^4}$:

1. **Componente $g_{uu}$:**
   $$g_{uu} = \|X_u\|^2 = \|\gamma'(u) + v V'(u)\|^2 = \|\gamma'(u)\|^2 + 2v \langle \gamma'(u), V'(u) \rangle + v^2 \|V'(u)\|^2$$
   Dado que $\|V'(u)\|^2 = \frac{1}{4}\sin^2(u/2) + \frac{1}{4}\cos^2(u/2) = \frac{1}{4}$, obtenemos:
   $$g_{uu}(u,v) = a^2(1+u^2) + \frac{v^2}{4}$$

2. **Componente $g_{uv}$:**
   $$g_{uv} = \langle X_u, X_v \rangle = \langle \gamma'(u) + v V'(u), V(u) \rangle = \langle \gamma'(u), V(u) \rangle + v \langle V'(u), V(u) \rangle$$
   Calculando el término interno: $\langle V'(u), V(u) \rangle = -\frac{1}{2}\sin(u/2)\cos(u/2) + \frac{1}{2}\cos(u/2)\sin(u/2) = 0$.
   Por lo tanto:
   $$g_{uv}(u,v) = 0$$

3. **Componente $g_{vv}$:**
   $$g_{vv} = \|X_v\|^2 = \|V(u)\|^2 = \cos^2(u/2) + \sin^2(u/2) = 1$$

Esto demuestra que la matriz del tensor métrico inducido $g = \text{diag}\left(a^2(1+u^2) + \frac{v^2}{4}, \; 1\right)$ es estrictamente diagonal. $\blacksquare$

---

### 3.3 Reducción del Operador Cuántico y el Potencial de Curvatura de Schrödinger

La proyección de la dinámica transversal hacia la curva unidimensional orientada por la longitud de arco $s$ permite formalizar la cuantización de las oscilaciones de curvatura mediante la formulación de Schrödinger.

#### Definición 3.3 (Espacio de Hilbert y Dominio de Operadores)
Sea $\mathcal{H}_{L^2} = L^2([0, \infty), ds)$ el espacio de Hilbert de funciones complejas de cuadrado integrable respecto a la medida de Lebesgue unidimensional, provisto del producto interno:

$$\langle \psi, \phi \rangle_{\mathcal{H}_{L^2}} = \int_0^\infty \overline{\psi(s)} \phi(s) \, ds$$

Definimos el operador diferencial de Schrödinger unidimensional $H: \mathcal{D}(H) \subset \mathcal{H}_{L^2} \to \mathcal{H}_{L^2}$ inducido por la curvatura de Frenet-Serret como:

$$H \psi(s) = -\frac{d^2 \psi(s)}{ds^2} + V(s)\psi(s)$$

donde el potencial geométrico $V(s)$ está definido por el cuadrado de la curvatura extrínseca de la inmersión:

$$V(s) = \kappa(s)^2 = \frac{(u(s))^2 + 2}{a^2 (1 + (u(s))^2)^3}$$

El dominio inicial denso se especifica sobre la clase de funciones suaves de soporte compacto: $\mathcal{D}_0(H) = C_c^\infty((0, \infty))$.

---

### 3.4 Teorema de Caracterización Espectral Completa y Autoadjunción

Establecemos ahora el teorema principal del capítulo, que formaliza la autoadjunción del operador espectral de Schrödinger y su relación con la ausencia de modos acotados inestables.

#### Teorema 3.4 (Autoadjunción Esencial y Estructura Espectral de $H$)
*El operador diferencial de Schrödinger $(H, \mathcal{D}_0(H))$ con potencial de curvatura geométrico $V(s) = \kappa(s)^2$ cumple rigurosamente las siguientes propiedades espectrales:*

1. **Autoadjunción Esencial:** *El operador $(H, \mathcal{D}_0(H))$ es esencialmente autoadjunto en $\mathcal{H}_{L^2}$. Su única extensión autoadjunta $\overline{H} = H^*$ posee por dominio el espacio Sobolev-Dirichlet:*
   $$\mathcal{D}(\overline{H}) = \left\{ \psi \in H^2((0, \infty)) \cap H_0^1((0, \infty)) \;\middle|\; -\psi'' + V(s)\psi \in L^2([0, \infty)) \right\}$$

2. **Espectro Esencial y Ausencia de Estados Ligados Negativos:** *El espectro esencial de $\overline{H}$ es puramente continuo y no negativo, abarcando el semieje real:*
   $$\sigma_{\text{ess}}(\overline{H}) = [0, \infty)$$
   *Además, el operador no admite autovalores discretos negativos ($\sigma_d(\overline{H}) \cap (-\infty, 0) = \emptyset$), garantizando la estabilidad estricta del flujo espiral cuántico.*

##### Demostración.
Para verificar la autoadjunción esencial, evaluamos la condición de punto límite de Weyl en ambos extremos del intervalo $(0, \infty)$.

En $s \to 0^+$, dado que $u(0) = 0$, el potencial $V(s)$ diverge como una constante bien definida $V(0) = \kappa(0)^2 = \frac{2}{a^2} < \infty$. Al ser $V(s)$ continuo y acotado superiormente en cualquier vecindad cerrada conteniendo a cero, el comportamiento en $s=0$ se clasifica en el caso de punto límite/círculo límite regular bajo la condición de Dirichlet $\psi(0) = 0$.

En $s \to \infty$, según la expansión asintótica del Teorema 3.1:

$$V(s) = \kappa(s)^2 = \frac{1}{2as} + \mathcal{O}\left(\frac{\ln s}{s^2}\right)$$

Dado que $V(s)$ es continuo y $V(s) \to 0$ cuando $s \to \infty$, el potencial está acotado inferiormente en todo el dominio $[0, \infty)$. Por el criterio clásico de punto límite de Weyl-Kodaira, si un potencial $V(s)$ satisface $V(s) \ge -C$ para alguna constante $C > 0$, el operador $-\frac{d^2}{ds^2} + V(s)$ es de punto límite en $+\infty$. Esto garantiza que el operador posee índices de deficiencia nulos $(0,0)$, demostrando su autoadjunción esencial sobre $\mathcal{D}_0(H)$.

Para determinar la estructura del espectro esencial $\sigma_{\text{ess}}(\overline{H})$, empleamos el Teorema de Weyl sobre la invariancia espectral bajo perturbaciones relativamente compactas. Como $\lim_{s \to \infty} V(s) = 0$, el potencial $V(s)$ actúa como una perturbación infinitamente pequeña en el infinito con respecto al operador de partícula libre $H_0 = -\frac{d^2}{ds^2}$. Por consiguiente:

$$\sigma_{\text{ess}}(\overline{H}) = \sigma_{\text{ess}}(H_0) = [0, \infty)$$

Finalmente, para probar la inexistencia de autovalores discretos negativos $\lambda < 0$, evaluamos el producto interno sobre una función arbitraria $\psi \in \mathcal{D}(\overline{H})$:

$$\langle \psi, \overline{H}\psi \rangle_{\mathcal{H}_{L^2}} = \int_0^\infty \overline{\psi(s)} \left( -\psi''(s) + V(s)\psi(s) \right) ds$$

Integrando por partes el primer término y aplicando la condición de contorno $\psi(0) = 0$:

$$\langle \psi, \overline{H}\psi \rangle_{\mathcal{H}_{L^2}} = \int_0^\infty \left| \frac{d\psi(s)}{ds} \right|^2 ds + \int_0^\infty V(s) |\psi(s)|^2 ds$$

Dado que $V(s) = \kappa(s)^2 \ge 0$ para todo $s \in [0, \infty)$, ambos términos del integrando son manifiestamente no negativos:

$$\langle \psi, \overline{H}\psi \rangle_{\mathcal{H}_{L^2}} \ge 0, \quad \forall \psi \in \mathcal{D}(\overline{H})$$

Por consiguiente, el operador es estrictamente no negativo $\overline{H} \ge 0$, lo que prohíbe la existencia de cualquier estado ligado con energía negativa $\lambda < 0$. 

Esta positividad espectral confirma la estabilidad del potencial de curvatura en la variedad inmersa $\Sigma$ y completa la fundamentación del operador de Schrödinger en la estructura global del tratado. ◼